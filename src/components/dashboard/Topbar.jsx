import { useState } from "react";
import "./Topbar.css";

export default function Topbar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <header className="topbar">
            <div className="topbar-left">
                <div className="search-container">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search projects, models, or locations..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <span className="search-shortcut">⌘K</span>
                </div>
            </div>

            <div className="topbar-right">
                <button className="notification-btn">
                    <span className="notif-icon">🔔</span>
                    <span className="notif-dot"></span>
                </button>

                <div className="user-profile">
                    <div
                        className="user-avatar"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    >
                        <span>R</span>
                    </div>

                    <div className="user-info">
                        <span className="user-name">Rishabh Gupta</span>
                        <span className="user-role">Student</span>
                    </div>

                    <button
                        className="dropdown-arrow"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    >
                        {isDropdownOpen ? "▲" : "▼"}
                    </button>

                    {isDropdownOpen && (
                        <div className="dropdown-menu">
                            <button className="dropdown-item">Profile</button>
                            <button className="dropdown-item">Settings</button>
                            <div className="dropdown-divider"></div>
                            <button className="dropdown-item logout">Logout</button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}