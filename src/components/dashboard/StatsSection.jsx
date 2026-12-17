import "./StatsSection.css";

const stats = [
  { id: 1, value: "12", label: "Total Projects", icon: "📁" },
  { id: 2, value: "8", label: "3D Models", icon: "◈" },
  { id: 3, value: "24.6 GB", label: "Storage Used", icon: "💾" },
  { id: 4, value: "3.2 hrs", label: "Processing Time", icon: "⏱" }
];

export default function StatsSection() {
  return (
    <section className="stats-section">
      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.id} className="stat-card">
            <span className="stat-icon">{stat.icon}</span>
            <div className="stat-info">
              <span className="stat-number">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="sustainability-card">
        <span className="sustainability-icon">🌱</span>
        <div className="sustainability-text">
          <p>Helping build a</p>
          <p className="highlight">smarter, sustainable world.</p>
        </div>
      </div>
    </section>
  );
}