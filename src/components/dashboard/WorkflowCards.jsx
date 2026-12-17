import "./WorkflowCards.css";

const workflowData = [
    {
        id: 1,
        icon: "⬆",
        title: "Upload Video",
        description: "Drag & drop or browse\nyour drone footage",
        color: "#00b4ff"
    },
    {
        id: 2,
        icon: "🤖",
        title: "AI Reconstruction",
        description: "Our AI converts video\nto 3D models",
        color: "#00d4ff"
    },
    {
        id: 3,
        icon: "✎",
        title: "Explore & Edit",
        description: "View, analyze and refine\nyour 3D model",
        color: "#4ecdc4"
    },
    {
        id: 4,
        icon: "↓",
        title: "Export & Share",
        description: "Download in multiple\nformats (GLB, OBJ, etc.)",
        color: "#6c5ce7"
    }
];

export default function WorkflowCards() {
    return (
        <section className="workflow-section">
            <h2 className="section-title">Workflow</h2>
            <div className="workflow-grid">
                {workflowData.map((item, index) => (
                    <div
                        key={item.id}
                        className="workflow-card"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="card-icon" style={{ color: item.color }}>
                            {item.icon}
                        </div>
                        <h3 className="card-title">{item.title}</h3>
                        <p className="card-description">{item.description}</p>
                        <div className="card-arrow" style={{ color: item.color }}>
                            →
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}