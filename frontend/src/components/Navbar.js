import SearchBar from "./SearchBar";

export default function Navbar({ onSearch }) {

    return (
        <header className="navbar">

            <SearchBar
                onSearch={onSearch}
            />

            <div className="profile">
                👤 User
            </div>

        </header>
    );
}