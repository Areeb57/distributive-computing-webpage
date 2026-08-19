import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { FileProvider } from "@/context/FileContext";

export default function DashboardLayout({ children }) {

    return (
        <FileProvider>

            <div className="dashboard">

                <Sidebar />

                <main className="main">

                    <Navbar />

                    {children}

                </main>

            </div>

        </FileProvider>
    );
}