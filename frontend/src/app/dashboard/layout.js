"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({ children }) {

    const [files, setFiles] = useState([]);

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

    return (
        <div className="dashboard">

            <Sidebar />

            <main className="main">

                <Navbar
                    onCreateDocument={createDocument}
                />

                {children}

            </main>

        </div>
    );
}