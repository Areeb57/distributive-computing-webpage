"use client";

import { useState } from "react";

export default function FileEditor({ file, onClose, onSave }) {

    const [name, setName] = useState(file.name);
    const [content, setContent] = useState(file.content);

    function handleSave() {

        const updatedFile = {
            ...file,
            name: name,
            content: content,
            updatedAt: new Date()
        };

        onSave(updatedFile);
    }

    return (
        <div className="editor">

            <div className="editor-header">

                <button onClick={onClose}>
                    ← Back
                </button>

                <button onClick={handleSave}>
                    💾 Save
                </button>

            </div>

            <div className="editor-body">

                <input
                    className="editor-title"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="File name"
                />

                <textarea
                    className="editor-content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Start writing..."
                />

            </div>

        </div>
    );
}