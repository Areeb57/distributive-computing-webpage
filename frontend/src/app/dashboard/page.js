"use client";

import { useState } from "react";
import CreateButton from "@/components/CreateButton";
import FileGrid from "@/components/FileGrid";
import FileEditor from "@/components/FileEditor";

export default function Dashboard() {

    const [files, setFiles] = useState([]);

    const [selectedFile, setSelectedFile] = useState(null);

    function createDocument() {

        const newFile = {
            id: Date.now(),
            name: "Untitled Document",
            content: "",
            createdAt: new Date()
        };

        setFiles((previousFiles) => [
            ...previousFiles,
            newFile
        ]);
    }

    function openFile(file) {
        setSelectedFile(file);
    }

    function renameFile(file) {

        const newName = window.prompt(
            "Enter a new file name:",
            file.name
        );

        if (!newName || newName.trim() === "") {
            return;
        }

        setFiles((previousFiles) =>
            previousFiles.map((currentFile) =>
                currentFile.id === file.id
                    ? {
                        ...currentFile,
                        name: newName.trim(),
                        updatedAt: new Date()
                    }
                    : currentFile
            )
        );
    }

    function toggleStar(file) {

        setFiles((previousFiles) =>
            previousFiles.map((currentFile) =>
                currentFile.id === file.id
                    ? {
                        ...currentFile,
                        isStarred: !currentFile.isStarred
                    }
                    : currentFile
            )
        );
    }

    function deleteFile(file) {

        setFiles((previousFiles) =>
            previousFiles.map((currentFile) =>
                currentFile.id === file.id
                    ? {
                        ...currentFile,
                        isDeleted: true
                    }
                    : currentFile
            )
        );
    }

    function saveFile(updatedFile) {

        setFiles((previousFiles) =>
            previousFiles.map((file) =>
                file.id === updatedFile.id
                    ? updatedFile
                    : file
            )
        );

        setSelectedFile(updatedFile);
    }

    return (
        <section className="content">

            {selectedFile ? (

                <FileEditor
                    file={selectedFile}
                    onClose={() => setSelectedFile(null)}
                    onSave={saveFile}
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
                        files={files.filter((file) => !file.isDeleted)}
                        onOpenFile={openFile}
                        onRenameFile={renameFile}
                        onStarFile={toggleStar}
                        onDeleteFile={deleteFile}
                    />
                </>

            )}

        </section>
    );
}