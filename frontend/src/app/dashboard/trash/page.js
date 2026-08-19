"use client";

import { useFiles } from "@/context/FileContext";

export default function Trash() {

    const {
        files,
        restoreFile,
        permanentlyDeleteFile
    } = useFiles();

    const deletedFiles = files.filter(
        (file) => file.isDeleted
    );

    return (
        <section className="content">

            <div className="content-header">

                <h1>Trash</h1>

            </div>

            {deletedFiles.length === 0 ? (

                <div className="empty-files">
                    <p>Trash is empty.</p>
                </div>

            ) : (

                <div className="trash-list">

                    {deletedFiles.map((file) => (

                        <div
                            className="trash-item"
                            key={file.id}
                        >

                            <div>
                                📄 {file.name}
                            </div>

                            <div className="trash-actions">

                                <button
                                    onClick={() =>
                                        restoreFile(file)
                                    }
                                >
                                    ↩ Restore
                                </button>

                                <button
                                    onClick={() =>
                                        permanentlyDeleteFile(file)
                                    }
                                >
                                    🗑 Delete Permanently
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </section>
    );
}