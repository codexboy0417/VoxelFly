import "./ActivityCard.css";

export default function ActivityCard() {
  // Simple chart data - 7 days
  const chartData = [15, 22, 18, 30, 25, 35, 40];
  const maxValue = Math.max(...chartData);

  return (
    <div className="activity-card">
      <div className="card-header">
        <h3>Today's Activity</h3>
      </div>

      <div className="activity-stats">
        <div className="stat-item">
          <span className="stat-value">7</span>
          <span className="stat-label">Projects</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">5</span>
          <span className="stat-label">Models</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">2.4 GB</span>
          <span className="stat-label">Processed</span>
        </div>
      </div>

      <div className="activity-chart">
        {chartData.map((value, index) => (
          <div key={index} className="chart-bar-container">
            <div 
              className="chart-bar"
              style={{
                height: `${(value / maxValue) * 100}%`,
                animationDelay: `${index * 0.05}s`
              }}
            >
              <span className="chart-tooltip">{value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="chart-labels">
        <span>M</span>
        <span>T</span>
        <span>W</span>
        <span>T</span>
        <span>F</span>
        <span>S</span>
        <span>S</span>
      </div>
    </div>
  );
}