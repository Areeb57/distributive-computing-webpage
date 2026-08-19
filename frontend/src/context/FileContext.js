"use client";

import { createContext, useContext, useState } from "react";

const FileContext = createContext();

export function FileProvider({ children }) {

    const [files, setFiles] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    // your createDocument, saveFile, renameFile,
    // toggleStar, deleteFile, etc. functions stay here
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