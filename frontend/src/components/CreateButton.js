"use client";

import { useState } from "react";

export default function CreateButton({ onCreateDocument }) {

    const [open, setOpen] = useState(false);

    function handleCreateDocument() {

        onCreateDocument();

        setOpen(false);
    }

    return (
        <div className="create-container">

            <button
                className="create-button"
                onClick={() => setOpen(!open)}
            >
                + Create
            </button>

            {open && (
                <div className="create-menu">

                    <button onClick={handleCreateDocument}>
                        📄 New Document
                    </button>

                    <button>
                        📁 New Folder
                    </button>

                </div>
            )}

        </div>
    );
}