import { useState } from "react";
import "./RecentProjects.css";

const projects = [
  {
    id: 1,
    name: "Campus_North",
    date: "Dec 15, 2025",
    time: "2:30 PM",
    status: "Completed",
    statusColor: "#4ecdc4"
  },
  {
    id: 2,
    name: "Quarry_Site",
    date: "Dec 14, 2025",
    time: "11:20 AM",
    status: "Processing",
    statusColor: "#00b4ff"
  },
  {
    id: 3,
    name: "Stadium_3D",
    date: "Dec 12, 2025",
    time: "4:45 PM",
    status: "Failed",
    statusColor: "#ff6b6b"
  },
  {
    id: 4,
    name: "Construction_Zone",
    date: "Dec 10, 2025",
    time: "9:15 AM",
    status: "Completed",
    statusColor: "#4ecdc4"
  }
];

const tabs = ["All", "Processing", "Completed", "Failed"];

export default function RecentProjects() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter(p => p.status === activeTab);

  return (
    <div className="recent-projects">
      <div className="section-header">
        <h2 className="section-title">Recent Projects</h2>
        <div className="project-tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-list">
        {filteredProjects.map(project => (
          <div key={project.id} className="project-item">
            <div className="project-thumbnail">
              <span className="thumbnail-placeholder">📐</span>
            </div>
            <div className="project-info">
              <span className="project-name">{project.name}</span>
              <span className="project-date">
                {project.date} • {project.time}
              </span>
            </div>
            <div className="project-status">
              <span 
                className="status-dot"
                style={{ background: project.statusColor }}
              ></span>
              <span 
                className="status-label"
                style={{ color: project.statusColor }}
              >
                {project.status}
              </span>
            </div>
            <button className="project-menu">⋯</button>
          </div>
        ))}
      </div>
    </div>
  );
}