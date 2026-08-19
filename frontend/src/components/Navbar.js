"use client";

import SearchBar from "./SearchBar";
import { useFiles } from "@/context/FileContext";

export default function Navbar() {

    const { setSearchTerm } = useFiles();

    return (
        <header className="navbar">

            <SearchBar onSearch={setSearchTerm} />

            <div className="profile">
                👤 User
            </div>

        </header>
    );
}