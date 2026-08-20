import SearchBar from "./SearchBar";
// import CreateButton from "./CreateButton";

export default function Navbar({ onCreateDocument }) {

    return (
        <header className="navbar">

            <SearchBar />

            {/* <CreateButton
                onCreateDocument={onCreateDocument}
            /> */}

            <div className="profile">
                👤 User
            </div>

        </header>
    );
}