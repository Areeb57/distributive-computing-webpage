"use client";

import { useState } from "react";

export default function FileCard({
    file,
    onOpen,
    onRename,
    onStar,
    onDelete
}) {

    const [menuOpen, setMenuOpen] = useState(false);

    function handleRename() {
        setMenuOpen(false);
        onRename(file);
    }

    function handleStar() {
        setMenuOpen(false);
        onStar(file);
    }

    function handleDelete() {
        setMenuOpen(false);
        onDelete(file);
    }

    return (
        <div className="file-card">

            <div
                className="file-main"
                onClick={() => onOpen(file)}
            >

                <div className="file-icon">
                    📄
                </div>

                <h3>{file.name}</h3>

                <p>
                    {file.isStarred ? "⭐ Starred" : "Document"}
                </p>

            </div>

            <div className="file-menu-container">

                <button
                    className="file-menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ⋮
                </button>

                {menuOpen && (

                    <div className="file-menu">

                        <button onClick={handleRename}>
                            ✏ Rename
                        </button>

                        <button onClick={handleStar}>
                            {file.isStarred
                                ? "☆ Remove Star"
                                : "⭐ Star"}
                        </button>

                        <button onClick={handleDelete}>
                            🗑 Delete
                        </button>

                    </div>

                )}

            </div>

        </div>
    );
}