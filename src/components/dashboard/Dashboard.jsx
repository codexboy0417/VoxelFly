import { useEffect, useRef, useState, useCallback } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import HeroSection from "./HeroSection";
import WorkflowCards from "./WorkflowCards";
import RecentProjects from "./RecentProjects";
import ActivityCard from "./ActivityCard";
import ProcessingCard from "./ProcessingCard";
import StatsSection from "./StatsSection";
import { Analytics } from "./Analytics";
import VideoUploadModal from "./VideoUploadModal";

import "./Dashboard.css";

export default function Dashboard({ onLogout }) {
  const dashboardRef = useRef(null);
  const [currentPage,   setCurrentPage]   = useState("Dashboard");
  const [modalOpen,     setModalOpen]     = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [uploadError,   setUploadError]   = useState(null);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [modalOpen]);

  const handleVideoSelected = useCallback((file) => {
    setSelectedVideo(file);
    setUploadError(null);
    setModalOpen(true);
  }, []);

  const handleVideoError = useCallback((message) => {
    setUploadError(message);
    setSelectedVideo(null);
  }, []);

  const handleModalClose = useCallback(() => {
    setModalOpen(false);
    setSelectedVideo(null);
    setUploadError(null);
  }, []);

  const handleStartProcessing = useCallback(({ file, config }) => {
    // Integration point for future backend:
    // POST /api/reconstruction/jobs  { fileName, fileSize, configuration }
    console.log("[VoxelFLY] Start processing job:", { file: file.name, config });
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "Analytics":
        return (
          <Analytics
            onOpenExport={() => console.log("Export clicked")}
            onInspect3D={(location) => console.log("Inspect 3D:", location)}
          />
        );
      default:
        return (
          <>
            <HeroSection
              onVideoSelected={handleVideoSelected}
              onVideoError={handleVideoError}
            />

            {/* Inline validation error (shown below hero if modal can't open) */}
            {uploadError && !modalOpen && (
              <div className="dashboard-upload-error">
                <span>⚠</span>
                <span>{uploadError}</span>
                <button onClick={() => setUploadError(null)} aria-label="Dismiss error">✕</button>
              </div>
            )}

            <WorkflowCards />
            <div className="dashboard-grid">
              <RecentProjects />
              <div className="dashboard-right-column">
                <ActivityCard />
                <ProcessingCard />
              </div>
            </div>
            <StatsSection />
          </>
        );
    }
  };

  return (
    <div className={`dashboard ${modalOpen ? "dashboard--blurred" : ""}`} ref={dashboardRef}>
      <Sidebar onLogout={onLogout} onNavigate={setCurrentPage} currentPage={currentPage} />
      <div className="dashboard-main">
        <Topbar />
        <div className="dashboard-content">
          {renderPage()}
        </div>
      </div>

      {/* ── Upload + Reconstruction Modal ── */}
      <VideoUploadModal
        file={selectedVideo}
        isOpen={modalOpen}
        onClose={handleModalClose}
        onStartProcessing={handleStartProcessing}
      />
    </div>
  );
}