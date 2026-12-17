import "./ProcessingCard.css";

const pipelineSteps = [
  { id: 1, label: "Upload Complete", status: "complete" },
  { id: 2, label: "AI Analysis", status: "complete" },
  { id: 3, label: "3D Reconstruction", status: "active" },
  { id: 4, label: "Texturing", status: "pending" },
  { id: 5, label: "Finalizing", status: "pending" }
];

export default function ProcessingCard() {
  return (
    <div className="processing-card">
      <div className="card-header">
        <h3>Current Processing</h3>
        <span className="processing-badge">Live</span>
      </div>

      <div className="processing-project">
        <span className="project-label">Project</span>
        <span className="project-name">Campus_North</span>
        <span className="project-stage">3D Reconstruction</span>
      </div>

      <div className="processing-progress">
        <div className="progress-percent">68%</div>
        <div className="progress-track">
          <div className="progress-bar" style={{ width: '68%' }}></div>
        </div>
        <div className="progress-time">Estimated time: 12 min</div>
      </div>

      <div className="pipeline-steps">
        {pipelineSteps.map((step, index) => (
          <div key={step.id} className="pipeline-step">
            <div className="step-indicator">
              <div className={`step-circle ${step.status}`}>
                {step.status === 'complete' && '✓'}
                {step.status === 'active' && '●'}
                {step.status === 'pending' && '○'}
              </div>
              {index < pipelineSteps.length - 1 && (
                <div className={`step-line ${step.status === 'pending' ? 'pending' : 'complete'}`}></div>
              )}
            </div>
            <span className={`step-label ${step.status}`}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}