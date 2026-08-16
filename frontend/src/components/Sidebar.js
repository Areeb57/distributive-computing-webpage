import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                📁 File Manager
            </div>

            <nav className="sidebar-nav">

                <Link href="/dashboard">
                    🏠 Home
                </Link>

                <Link href="/dashboard/files">
                    📁 My Files
                </Link>

                <Link href="/dashboard/starred">
                    ⭐ Starred
                </Link>

                <Link href="/dashboard/recent">
                    🕘 Recent
                </Link>

                <Link href="/dashboard/trash">
                    🗑️ Trash
                </Link>

            </nav>

            <div className="sidebar-bottom">

                <Link href="/dashboard/settings">
                    ⚙️ Settings
                </Link>

                <Link href="/dashboard/profile">
                    👤 Profile
                </Link>

            </div>

        </aside>
    );
}