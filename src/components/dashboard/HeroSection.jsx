import { useRef, useCallback } from "react";
import "./HeroSection.css";

const ALLOWED_TYPES = [
    "video/mp4",
    "video/quicktime",
    "video/webm",
];

const ALLOWED_EXTENSIONS = [".mp4", ".mov", ".webm"];

const MAX_FILE_SIZE_MB = 500;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

function getFileExtension(name) {
    const dotIndex = name.lastIndexOf(".");
    if (dotIndex === -1) return "";
    return name.slice(dotIndex).toLowerCase();
}

function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(0)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

/**
 * HeroSection
 *
 * Props:
 *   onVideoSelected(file)  — called with a validated File object when user picks a video.
 *                            Called with null + error string when validation fails.
 *   onVideoError(message)  — called with an error string when validation fails.
 */
export default function HeroSection({ onVideoSelected, onVideoError }) {
    const fileInputRef = useRef(null);

    const handleUploadClick = useCallback(() => {
        fileInputRef.current?.click();
    }, []);

    const handleVideoSelect = useCallback((event) => {
        const file = event.target.files?.[0];

        // Allow re-selecting the same file
        event.target.value = "";

        if (!file) return;

        // Validate type
        const extension = getFileExtension(file.name);
        const isValidType = ALLOWED_TYPES.includes(file.type);
        const isValidExt  = ALLOWED_EXTENSIONS.includes(extension);

        if (!isValidType && !isValidExt) {
            if (onVideoError) {
                onVideoError(
                    `Invalid file type "${extension || file.type}". Please select an MP4, MOV, or WEBM video.`
                );
            }
            return;
        }

        // Validate size
        if (file.size > MAX_FILE_SIZE_BYTES) {
            if (onVideoError) {
                onVideoError(
                    `File size (${formatFileSize(file.size)}) exceeds the ${MAX_FILE_SIZE_MB} MB limit. Please select a smaller video.`
                );
            }
            return;
        }

        console.log("Selected drone video:", file);
        if (onVideoSelected) onVideoSelected(file);
    }, [onVideoSelected, onVideoError]);

    return (
        <section className="hero-section">
            <div
                className="hero-background"
                style={{ backgroundImage: `url(/assets/dashboard/hero-bg.png)` }}
            >
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content">
                <div className="hero-left">
                    <h1 className="hero-title">
                        From Drone Footage
                        <br />
                        to <span className="highlight">Digital Reality.</span>
                    </h1>

                    <div className="hero-subtitle">
                        <span>REAL PLACES.</span>
                        <span>REAL MODELS.</span>
                        <span>A SMARTER TOMORROW.</span>
                    </div>

                    <p className="hero-description">
                        Reconstruct. Visualize. Analyze. Transform.
                        <br />
                        VoxelFLY helps you create accurate 3D models from
                        drone videos — in a single, seamless workflow.
                    </p>

                    <div className="hero-actions">
                        <button className="btn-primary" onClick={handleUploadClick}>
                            Upload Drone Video →
                        </button>
                        <button className="btn-secondary">
                            Watch Demo
                        </button>
                    </div>

                    {/* Hidden native file picker */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm"
                        style={{ display: "none" }}
                        onChange={handleVideoSelect}
                    />
                </div>

                <div className="hero-right">
                    <div className="sih-card">
                        <div className="sih-badge">
                            <span className="sih-code">SIH26158</span>
                            <span className="sih-flag">🇮🇳</span>
                        </div>
                        <h3 className="sih-title">
                            Single Pass Drone Video
                            <br />
                            to 3D Model
                        </h3>
                        <div className="sih-progress">
                            <div className="progress-track">
                                <div className="progress-bar" style={{ width: "68%" }}></div>
                            </div>
                            <span className="progress-label">68% Complete</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}