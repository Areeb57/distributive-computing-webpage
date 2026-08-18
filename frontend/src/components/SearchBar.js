"use client";

import { useState } from "react";

export default function SearchBar({ onSearch }) {

    const [search, setSearch] = useState("");

    function handleSearch(e) {

        const value = e.target.value;

        setSearch(value);

        onSearch(value);
    }

    return (
        <div className="search">

            <span>🔍</span>

            <input
                type="text"
                placeholder="Search files..."
                value={search}
                onChange={handleSearch}
            />

        </div>
    );
}