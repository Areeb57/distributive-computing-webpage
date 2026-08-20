"use client";

import { createContext, useContext, useState } from "react";

const FileContext = createContext();

export function FileProvider({ children }) {

    const [files, setFiles] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    function createDocument() {

        const newFile = {
            id: Date.now(),
            name: "Untitled Document",
            content: "",
            createdAt: new Date(),
            updatedAt: new Date(),
            isStarred: false,
            isDeleted: false
        };

        setFiles((previousFiles) => [
            ...previousFiles,
            newFile
        ]);
    }

    function openFile(file) {

        const updatedFile = {
            ...file,
            updatedAt: new Date()
        };

        setFiles((previousFiles) =>
            previousFiles.map((currentFile) =>
                currentFile.id === file.id
                    ? updatedFile
                    : currentFile
            )
        );

        return updatedFile;
    }

    function saveFile(updatedFile) {

        setFiles((previousFiles) =>
            previousFiles.map((file) =>
                file.id === updatedFile.id
                    ? updatedFile
                    : file
            )
        );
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

    function restoreFile(file) {

        setFiles((previousFiles) =>
            previousFiles.map((currentFile) =>
                currentFile.id === file.id
                    ? {
                        ...currentFile,
                        isDeleted: false
                    }
                    : currentFile
            )
        );
    }

    function permanentlyDeleteFile(file) {

        setFiles((previousFiles) =>
            previousFiles.filter(
                (currentFile) => currentFile.id !== file.id
            )
        );
    }

    return (
        <FileContext.Provider
            value={{
                files,
                searchTerm,
                setSearchTerm,

                createDocument,
                openFile,
                saveFile,
                renameFile,
                toggleStar,
                deleteFile,
                restoreFile,
                permanentlyDeleteFile
            }}
        >
            {children}
        </FileContext.Provider>
    );
}

export function useFiles() {
    return useContext(FileContext);
}