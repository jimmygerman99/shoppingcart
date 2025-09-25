// RootLayout.jsx
import { Outlet } from "react-router-dom";
import NavBar from "./Components/navbar";
import "./index.css";

export default function RootLayout() {
    return (
        <div className="head">
            <NavBar />
            <main className="main">
                <Outlet />
            </main>
        </div>
    );
}
