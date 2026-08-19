"use client";

import { useState } from "react";

import CreateButton from "@/components/CreateButton";
import FileGrid from "@/components/FileGrid";
import FileEditor from "@/components/FileEditor";

import { useFiles } from "@/context/FileContext";

export default function Dashboard() {

  const {
    files,
    searchTerm,
    createDocument,
    openFile,
    saveFile,
    renameFile,
    toggleStar,
    deleteFile
  } = useFiles();

  const [selectedFile, setSelectedFile] = useState(null);

  function handleOpenFile(file) {

    const updatedFile = openFile(file);

    setSelectedFile(updatedFile);
  }

  /*
   * SEARCH HAPPENS HERE
   */

  const visibleFiles = files.filter((file) => {

    // Don't show deleted files
    if (file.isDeleted) {
      return false;
    }

    // If search is empty, show everything
    if (!searchTerm.trim()) {
      return true;
    }

    // Search by file name
    return file.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  });

  return (
    <section className="content">

      {selectedFile ? (

        <FileEditor
          file={selectedFile}
          onClose={() => setSelectedFile(null)}
          onSave={(updatedFile) => {

            saveFile(updatedFile);

            setSelectedFile(updatedFile);

          }}
        />

      ) : (

        <>
          <div className="content-header">

            <h1>My Files</h1>

            <CreateButton
              onCreateDocument={createDocument}
            />

          </div>

          <FileGrid
            files={visibleFiles}
            onOpenFile={handleOpenFile}
            onRenameFile={renameFile}
            onStarFile={toggleStar}
            onDeleteFile={deleteFile}
          />

        </>

      )}

    </section>
  );
}