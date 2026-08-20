"use client";

import { useFiles } from "@/context/FileContext";

export default function SearchBar() {

    const { searchTerm, setSearchTerm } = useFiles();

    function handleSearch(e) {
        setSearchTerm(e.target.value);
    }

    return (
        <div className="search">

            <span>🔍</span>

            <input
                type="text"
                placeholder="Search files..."
                value={searchTerm}
                onChange={handleSearch}
            />

        </div>
    );
}