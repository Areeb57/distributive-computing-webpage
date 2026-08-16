import FileCard from "./FileCard";

export default function FileGrid({ files, onOpenFile }) {

    if (files.length === 0) {
        return (
            <div className="empty-files">
                <p>No files yet.</p>
                <p>Create your first document using the + Create button.</p>
            </div>
        );
    }

    return (
        <div className="file-grid">

            {files.map((file) => (
                <FileCard
                    key={file.id}
                    file={file}
                    onOpen={onOpenFile}
                />
            ))}

        </div>
    );
}