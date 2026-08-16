"use client";

export default function FileCard({ file, onOpen }) {

    return (
        <div
            className="file-card"
            onClick={() => onOpen(file)}
        >

            <div className="file-icon">
                📄
            </div>

            <h3>{file.name}</h3>

            <p>Document</p>

        </div>
    );
}