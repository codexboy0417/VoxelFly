import { useState } from "react";
import "./Sidebar.css";

export default function Sidebar({ onLogout, onNavigate, currentPage }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    "Dashboard",
    "Projects",
    "Upload & Reconstruct",
    "3D Viewer",
    "3D Editor",
    "Export",
    "Analytics",
    "AI Tools",
    "Settings"
  ];

  const handleNavClick = (item) => {
    if (onNavigate) {
      onNavigate(item);
    }
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        className="mobile-toggle"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        ☰
      </button>

      <aside className={`sidebar ${isMobileOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-brand">
          <h1>
            Voxel<span>FLY</span>
          </h1>
          <p>SEE • MAP • MODEL • TRANSFORM</p>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${currentPage === item ? "active" : ""}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="nav-icon">
                {item === "Dashboard" && "◆"}
                {item === "Projects" && "📁"}
                {item === "Upload & Reconstruct" && "⬆"}
                {item === "3D Viewer" && "◈"}
                {item === "3D Editor" && "✎"}
                {item === "Export" && "↓"}
                {item === "Analytics" && "📊"}
                {item === "AI Tools" && "⚡"}
                {item === "Settings" && "⚙"}
              </span>
              <span className="nav-label">{item}</span>
              {currentPage === item && <span className="nav-indicator"></span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p className="version">VoxelFLY v0.1.0</p>
          <p className="tagline">Built for a Better Tomorrow.</p>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setIsMobileOpen(false)}
        ></div>
      )}
    </>
  );
}