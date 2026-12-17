import { useState, useRef, useEffect, useCallback } from "react";
import {
  PIPELINE_STAGES,
  startDemoProcessing,
  formatDuration,
  formatBytes,
  getFormatLabel,
} from "../../utils/processingSimulator";
import "./VideoUploadModal.css";

/* ─────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────── */
const QUALITY_OPTIONS = [
  { value: "standard", label: "Standard",          desc: "Faster processing with reduced detail" },
  { value: "high",     label: "High (Recommended)", desc: "Balanced quality and processing time" },
  { value: "ultra",    label: "Ultra",              desc: "Maximum available reconstruction detail" },
];

const FORMAT_OPTIONS = [
  { value: "glb",  label: "GLB" },
  { value: "obj",  label: "OBJ" },
  { value: "ply",  label: "PLY" },
];

const COORD_OPTIONS = [
  { value: "wgs84", label: "WGS84 (GPS)" },
  { value: "utm",   label: "UTM" },
  { value: "local", label: "Local Coordinate System" },
];

const STEPS = [
  { num: "01", label: "UPLOAD",    desc: "Select your drone footage" },
  { num: "02", label: "CONFIGURE", desc: "Set reconstruction options" },
  { num: "03", label: "PREVIEW",   desc: "Verify video and metadata" },
  { num: "04", label: "PROCESS",   desc: "Start 3D reconstruction" },
];

const DEFAULT_CONFIG = {
  quality:          "high",
  outputFormat:     "glb",
  coordSystem:      "wgs84",
  aiFiltering:      true,
  texturedModel:    true,
  orthomosaic:      false,
};

/* ─────────────────────────────────────────
   SMALL REUSABLE PIECES
───────────────────────────────────────── */

function Toggle({ checked, onChange, _id, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`vum-toggle ${checked ? "vum-toggle--on" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span className="vum-toggle-thumb" />
    </button>
  );
}

function Select({ value, onChange, options, id, label }) {
  return (
    <div className="vum-select-wrapper" aria-label={label}>
      <select
        id={id}
        className="vum-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <span className="vum-select-arrow">▾</span>
    </div>
  );
}

/* ─────────────────────────────────────────
   STEP INDICATOR
───────────────────────────────────────── */
function StepIndicator({ currentStep }) {
  const stepMap = { upload: 0, configure: 1, preview: 2, processing: 3 };
  const activeIndex = stepMap[currentStep] ?? 0;

  return (
    <div className="vum-steps" role="list">
      {STEPS.map((step, idx) => {
        const done    = idx < activeIndex;
        const active  = idx === activeIndex;
        const _pending = idx > activeIndex;
        return (
          <div key={step.num} className="vum-step-item" role="listitem">
            <div className={`vum-step-circle ${done ? "done" : active ? "active" : "pending"}`}>
              {done ? "✓" : step.num}
            </div>
            <div className="vum-step-info">
              <span className={`vum-step-label ${active ? "active" : done ? "done" : ""}`}>{step.label}</span>
              <span className="vum-step-desc">{step.desc}</span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className={`vum-step-line ${done ? "done" : active ? "active" : ""}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────
   VIDEO PREVIEW PANEL
───────────────────────────────────────── */
function VideoPreviewPanel({ file, videoMeta }) {
  const videoRef      = useRef(null);
  const [objectUrl, setObjectUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [frames, setFrames]       = useState([]);

  // Create / revoke object URL when file changes
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    setIsPlaying(false);
    setFrames([]);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  // Generate frame thumbnails via canvas (lightweight)
  useEffect(() => {
    if (!objectUrl || !videoMeta.duration || videoMeta.duration <= 0) return;
    const FRAME_COUNT = 6;
    const vid = document.createElement("video");
    vid.src = objectUrl;
    vid.muted = true;
    vid.crossOrigin = "anonymous";

    const capturedFrames = [];
    let currentFrame = 0;

    const captureNext = () => {
      if (currentFrame >= FRAME_COUNT) {
        setFrames([...capturedFrames]);
        return;
      }
      const t = (currentFrame / (FRAME_COUNT - 1)) * Math.min(videoMeta.duration, 30);
      vid.currentTime = t;
    };

    const onSeeked = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width  = 160;
        canvas.height = 90;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
        capturedFrames.push({
          dataUrl: canvas.toDataURL("image/jpeg", 0.7),
          time: vid.currentTime,
        });
        currentFrame++;
        captureNext();
      } catch {
        currentFrame++;
        captureNext();
      }
    };

    vid.addEventListener("seeked", onSeeked);
    vid.addEventListener("loadedmetadata", captureNext);
    vid.load();

    return () => {
      vid.removeEventListener("seeked", onSeeked);
      vid.removeEventListener("loadedmetadata", captureNext);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [objectUrl, videoMeta.duration]);

  const seekToFrame = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="vum-preview-panel">
      {/* ── Video selected badge ── */}
      <div className="vum-selected-badge">
        <span className="vum-check-icon">✓</span>
        <div className="vum-selected-info">
          <span className="vum-selected-title">Video Selected Successfully!</span>
          <span className="vum-selected-filename">{file.name}</span>
          <span className="vum-selected-size">{formatBytes(file.size)}</span>
        </div>
      </div>

      {/* ── Metadata chips ── */}
      <div className="vum-meta-chips">
        <div className="vum-meta-chip">
          <span className="chip-value">{getFormatLabel(file)}</span>
          <span className="chip-label">Format</span>
        </div>
        <div className="vum-meta-chip">
          <span className="chip-value">
            {videoMeta.width && videoMeta.height
              ? `${videoMeta.width} × ${videoMeta.height}`
              : "—"}
          </span>
          <span className="chip-label">Resolution</span>
        </div>
        <div className="vum-meta-chip">
          <span className="chip-value">
            {videoMeta.duration ? formatDuration(videoMeta.duration) : "—"}
          </span>
          <span className="chip-label">Duration</span>
        </div>
        <div className="vum-meta-chip">
          <span className="chip-value">{formatBytes(file.size)}</span>
          <span className="chip-label">File Size</span>
        </div>
      </div>

      {/* ── Video player ── */}
      {objectUrl && (
        <div className="vum-video-wrapper">
          <video
            ref={videoRef}
            src={objectUrl}
            className="vum-video"
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            playsInline
          />
          {!isPlaying && (
            <button className="vum-play-overlay" onClick={togglePlay} aria-label="Play video">
              <span className="vum-play-icon">▶</span>
            </button>
          )}
        </div>
      )}

      {/* ── Frame strip ── */}
      {frames.length > 0 && (
        <div className="vum-frame-strip">
          {frames.map((frame, i) => (
            <button
              key={i}
              className="vum-frame-thumb"
              onClick={() => seekToFrame(frame.time)}
              title={`Seek to ${formatDuration(frame.time)}`}
              aria-label={`Seek to ${formatDuration(frame.time)}`}
            >
              <img src={frame.dataUrl} alt={`Frame at ${formatDuration(frame.time)}`} />
            </button>
          ))}
          <span className="vum-frame-label">Preview frames · click to seek</span>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   PROCESSING CONFIG PANEL
───────────────────────────────────────── */
function ConfigPanel({ config, onChange }) {
  const set = (key, val) => onChange({ ...config, [key]: val });

  const qualityDesc = QUALITY_OPTIONS.find(q => q.value === config.quality)?.desc ?? "";

  return (
    <div className="vum-config-panel">
      <div className="vum-config-header">
        <span className="vum-config-title">Processing Configuration</span>
        <span className="vum-config-badge">Recommended</span>
      </div>

      {/* Quality */}
      <div className="vum-config-row">
        <div className="vum-config-left">
          <span className="vum-config-icon">⚙</span>
          <div>
            <span className="vum-config-name">Reconstruction Quality</span>
            <span className="vum-config-desc">{qualityDesc}</span>
          </div>
        </div>
        <Select
          id="quality"
          label="Reconstruction Quality"
          value={config.quality}
          onChange={(v) => set("quality", v)}
          options={QUALITY_OPTIONS}
        />
      </div>

      {/* Output Format */}
      <div className="vum-config-row">
        <div className="vum-config-left">
          <span className="vum-config-icon">◧</span>
          <div>
            <span className="vum-config-name">Output Format</span>
            <span className="vum-config-desc">3D model file format</span>
          </div>
        </div>
        <Select
          id="format"
          label="Output Format"
          value={config.outputFormat}
          onChange={(v) => set("outputFormat", v)}
          options={FORMAT_OPTIONS}
        />
      </div>

      {/* Coordinate System */}
      <div className="vum-config-row">
        <div className="vum-config-left">
          <span className="vum-config-icon">◎</span>
          <div>
            <span className="vum-config-name">Coordinate System</span>
            <span className="vum-config-desc">Georeferencing output</span>
          </div>
        </div>
        <Select
          id="coord"
          label="Coordinate System"
          value={config.coordSystem}
          onChange={(v) => set("coordSystem", v)}
          options={COORD_OPTIONS}
        />
      </div>

      {/* AI Object Filtering */}
      <div className="vum-config-row">
        <div className="vum-config-left">
          <span className="vum-config-icon">✦</span>
          <div>
            <span className="vum-config-name">AI Object Filtering</span>
            <span className="vum-config-desc">Remove moving objects (vehicles, people, etc.)</span>
          </div>
        </div>
        <Toggle
          id="ai_filter"
          label="AI Object Filtering"
          checked={config.aiFiltering}
          onChange={(v) => set("aiFiltering", v)}
        />
      </div>

      {/* Textured Model */}
      <div className="vum-config-row">
        <div className="vum-config-left">
          <span className="vum-config-icon">◈</span>
          <div>
            <span className="vum-config-name">Generate Textured Model</span>
            <span className="vum-config-desc">High-resolution textures</span>
          </div>
        </div>
        <Toggle
          id="texture"
          label="Generate Textured Model"
          checked={config.texturedModel}
          onChange={(v) => set("texturedModel", v)}
        />
      </div>

      {/* Orthomosaic */}
      <div className="vum-config-row">
        <div className="vum-config-left">
          <span className="vum-config-icon">⊞</span>
          <div>
            <span className="vum-config-name">Generate Orthomosaic</span>
            <span className="vum-config-desc">2D top-down map</span>
          </div>
        </div>
        <Toggle
          id="ortho"
          label="Generate Orthomosaic"
          checked={config.orthomosaic}
          onChange={(v) => set("orthomosaic", v)}
        />
      </div>

      {/* Estimation row */}
      <div className="vum-estimate-row">
        <span className="vum-estimate-info-icon">ℹ</span>
        <div className="vum-estimate-item">
          <span className="vum-estimate-label">Estimated Processing Time</span>
          <span className="vum-estimate-value">
            ⏱ {config.quality === "ultra" ? "45–70" : config.quality === "high" ? "25–40" : "10–20"} min
          </span>
        </div>
        <div className="vum-estimate-item">
          <span className="vum-estimate-label">Expected Output Size</span>
          <span className="vum-estimate-value">
            💾 {config.quality === "ultra" ? "2.5–4 GB" : config.quality === "high" ? "1.2–2.5 GB" : "0.4–1 GB"}
          </span>
        </div>
        <div className="vum-estimate-item">
          <span className="vum-estimate-label">Accuracy (Est.)</span>
          <span className="vum-estimate-value">
            ◎ {config.quality === "ultra" ? "> 97%" : config.quality === "high" ? "> 90%" : "> 82%"}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PROCESSING SCREEN
───────────────────────────────────────── */
function ProcessingScreen({ progress, currentStageId, statusText, elapsedSeconds }) {
  const completedIds = [];
  for (const s of PIPELINE_STAGES) {
    if (s.id === currentStageId) { break; }
    completedIds.push(s.id);
  }

  return (
    <div className="vum-processing-screen">
      {/* Animated scanner */}
      <div className="vum-scanner-wrap">
        <div className="vum-scanner-ring outer" />
        <div className="vum-scanner-ring mid" />
        <div className="vum-scanner-ring inner" />
        <div className="vum-scanner-pulse" />
        <div className="vum-scanner-percent">{progress}%</div>
      </div>

      <h2 className="vum-proc-title">Reconstructing 3D Reality</h2>
      <p className="vum-proc-subtitle">
        AeroLYRA is preparing your drone footage for<br />spatial reconstruction.
      </p>

      {/* Progress bar */}
      <div className="vum-proc-bar-wrap">
        <div className="vum-proc-bar" style={{ width: `${progress}%` }} />
      </div>

      <p className="vum-proc-status">{statusText}</p>
      <p className="vum-proc-elapsed">Elapsed: {formatDuration(elapsedSeconds)}</p>

      {/* Pipeline stages */}
      <div className="vum-pipeline">
        {PIPELINE_STAGES.map((stage) => {
          const done   = completedIds.includes(stage.id);
          const active = stage.id === currentStageId;
          return (
            <div key={stage.id} className={`vum-pipeline-item ${done ? "done" : active ? "active" : "pending"}`}>
              <span className="vum-pipeline-dot">
                {done ? "✓" : active ? "●" : "○"}
              </span>
              <span className="vum-pipeline-label">{stage.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   CANCEL CONFIRMATION DIALOG
───────────────────────────────────────── */
function CancelConfirmDialog({ onContinue, onConfirmCancel }) {
  return (
    <div className="vum-confirm-overlay" role="dialog" aria-modal="true" aria-label="Cancel confirmation">
      <div className="vum-confirm-box">
        <h3 className="vum-confirm-title">Stop Reconstruction?</h3>
        <p className="vum-confirm-body">
          Are you sure you want to cancel this reconstruction job?<br />
          All progress will be lost.
        </p>
        <div className="vum-confirm-actions">
          <button className="vum-btn-continue" onClick={onContinue}>
            Continue Processing
          </button>
          <button className="vum-btn-cancel-job" onClick={onConfirmCancel}>
            Cancel Job
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   SUCCESS STATE
───────────────────────────────────────── */
function SuccessScreen({ file, config, onClose }) {
  return (
    <div className="vum-success-screen">
      <div className="vum-success-icon">✓</div>
      <h2 className="vum-success-title">3D Model Ready</h2>
      <p className="vum-success-subtitle">Reconstruction pipeline completed successfully.</p>

      <div className="vum-success-meta">
        <div className="vum-success-row">
          <span>Project</span><span>{file.name.replace(/\.[^/.]+$/, "")}</span>
        </div>
        <div className="vum-success-row">
          <span>Output Format</span><span>{config.outputFormat.toUpperCase()}</span>
        </div>
        <div className="vum-success-row">
          <span>Coordinate System</span>
          <span>{COORD_OPTIONS.find(c => c.value === config.coordSystem)?.label ?? config.coordSystem}</span>
        </div>
      </div>

      <p className="vum-success-note">
        3D Viewer and Export will be available when the backend is connected.
      </p>

      <div className="vum-success-actions">
        <button className="vum-btn-secondary" disabled title="Coming soon">Open 3D Viewer</button>
        <button className="vum-btn-secondary" disabled title="Coming soon">Export Model</button>
        <button className="vum-btn-close-modal" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN MODAL
───────────────────────────────────────── */
export default function VideoUploadModal({ file, isOpen, onClose, onStartProcessing }) {
  const [currentStep,     setCurrentStep]     = useState("upload");
  const [config,          setConfig]          = useState({ ...DEFAULT_CONFIG });
  const [processingState, setProcessingState] = useState("idle"); // idle | running | done | error
  const [progress,        setProgress]        = useState(0);
  const [currentStageId,  setCurrentStageId]  = useState(PIPELINE_STAGES[0].id);
  const [statusText,      setStatusText]       = useState("");
  const [elapsedSeconds,  setElapsedSeconds]  = useState(0);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const [videoMeta, setVideoMeta] = useState({ width: null, height: null, duration: null });

  const cancelFnRef     = useRef(null);
  const elapsedTimer    = useRef(null);
  const modalContentRef = useRef(null);

  /* ── Extract metadata from file ── */
  useEffect(() => {
    if (!file) return;
    // eslint-disable-next-line react/set-state-in-effect
    setVideoMeta({ width: null, height: null, duration: null });

    const url = URL.createObjectURL(file);
    const vid = document.createElement("video");
    vid.preload = "metadata";
    vid.src = url;

    const onMeta = () => {
      setVideoMeta({
        width:    vid.videoWidth  || null,
        height:   vid.videoHeight || null,
        duration: vid.duration    || null,
      });
      URL.revokeObjectURL(url);
    };

    const onError = () => {
      URL.revokeObjectURL(url);
    };

    vid.addEventListener("loadedmetadata", onMeta);
    vid.addEventListener("error", onError);
    vid.load();

    return () => {
      vid.removeEventListener("loadedmetadata", onMeta);
      vid.removeEventListener("error", onError);
    };
  }, [file]);

  /* ── Reset state on open ── */
  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react/set-state-in-effect
      setCurrentStep("upload");
      setProcessingState("idle");
      setProgress(0);
      setCurrentStageId(PIPELINE_STAGES[0].id);
      setStatusText("");
      setElapsedSeconds(0);
      setShowCancelConfirm(false);
      setConfig({ ...DEFAULT_CONFIG });
    }
  }, [isOpen]);

  /* ── Escape key to close ── */
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        if (processingState === "running") {
          setShowCancelConfirm(true);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, processingState, onClose]);

  /* ── Focus trap ── */
  useEffect(() => {
    if (isOpen && modalContentRef.current) {
      modalContentRef.current.focus();
    }
  }, [isOpen]);

  /* ── Cleanup on unmount ── */
  useEffect(() => {
    return () => {
      if (cancelFnRef.current) cancelFnRef.current();
      if (elapsedTimer.current) clearInterval(elapsedTimer.current);
    };
  }, []);

  /* ── Start processing ── */
  const handleStartProcessing = useCallback(() => {
    setCurrentStep("processing");
    setProcessingState("running");
    setProgress(0);
    setElapsedSeconds(0);

    if (onStartProcessing) {
      onStartProcessing({ file, config });
    }

    // Elapsed timer
    elapsedTimer.current = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);

    // Demo simulation
    cancelFnRef.current = startDemoProcessing({
      onStageChange: setCurrentStageId,
      onProgress:    setProgress,
      onStatusText:  setStatusText,
      onComplete:    () => {
        setProcessingState("done");
        if (elapsedTimer.current) clearInterval(elapsedTimer.current);
      },
      isCancelled: () => false,
    });
  }, [file, config, onStartProcessing]);

  /* ── Cancel processing ── */
  const handleCancelProcessing = () => {
    if (cancelFnRef.current) cancelFnRef.current();
    if (elapsedTimer.current) clearInterval(elapsedTimer.current);
    setShowCancelConfirm(false);
    setProcessingState("idle");
    setCurrentStep("upload");
    setProgress(0);
    setElapsedSeconds(0);
  };

  /* ── Close with guard ── */
  const handleClose = () => {
    if (processingState === "running") {
      setShowCancelConfirm(true);
      return;
    }
    onClose();
  };

  if (!isOpen || !file) return null;

  const isProcessing = processingState === "running";
  const isDone       = processingState === "done";

  return (
    <div
      className="vum-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Upload Drone Video"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isProcessing) onClose();
      }}
    >
      <div
        className="vum-modal"
        ref={modalContentRef}
        tabIndex={-1}
      >
        {/* ── HEADER ── */}
        {!isDone && (
          <div className="vum-header">
            <div className="vum-header-left">
              <div className="vum-header-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28">
                  <path d="M12 16V8M8 12l4-4 4 4" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="3" y="3" width="18" height="18" rx="3" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h1 className="vum-title">Upload Drone Video</h1>
                <p className="vum-subtitle">
                  Select and configure your drone footage to begin 3D reconstruction.
                </p>
              </div>
            </div>

            <div className="vum-header-right">
              <div className="vum-secure-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="#4ecdc4" strokeWidth="2" width="16" height="16">
                  <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z"/>
                  <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div>
                  <span className="vum-secure-title">Your data is secure</span>
                  <span className="vum-secure-sub">Files are processed privately</span>
                </div>
              </div>
              <button
                className="vum-close-btn"
                onClick={handleClose}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* ── STEP INDICATOR ── */}
        {!isDone && <StepIndicator currentStep={currentStep} />}

        {/* ── BODY ── */}
        {isDone ? (
          <SuccessScreen file={file} config={config} onClose={onClose} />
        ) : isProcessing ? (
          <div className="vum-body-processing">
            <ProcessingScreen
              progress={progress}
              currentStageId={currentStageId}
              statusText={statusText}
              elapsedSeconds={elapsedSeconds}
            />
          </div>
        ) : (
          <div className="vum-body">
            <div className="vum-body-left">
              <VideoPreviewPanel file={file} videoMeta={videoMeta} />
            </div>
            <div className="vum-body-right">
              <ConfigPanel config={config} onChange={setConfig} />
            </div>
          </div>
        )}

        {/* ── FOOTER ── */}
        {!isDone && (
          <div className="vum-footer">
            {isProcessing ? (
              <>
                <button
                  className="vum-btn-cancel"
                  onClick={() => setShowCancelConfirm(true)}
                  aria-label="Cancel processing"
                >
                  Cancel Processing
                </button>
                <span className="vum-footer-note">Demo mode — no server connection</span>
              </>
            ) : (
              <>
                <button
                  className="vum-btn-cancel"
                  onClick={handleClose}
                  aria-label="Cancel and close modal"
                >
                  ✕ Cancel
                </button>
                <div className="vum-footer-right">
                  <button
                    className="vum-btn-start"
                    onClick={handleStartProcessing}
                    aria-label="Start 3D reconstruction"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <polygon points="5,3 19,12 5,21"/>
                    </svg>
                    Start Processing
                    <span className="vum-start-arrow">→</span>
                  </button>
                  <span className="vum-footer-note">Your video will be processed locally/securely</span>
                </div>
              </>
            )}
          </div>
        )}

        {/* ── CANCEL CONFIRM DIALOG ── */}
        {showCancelConfirm && (
          <CancelConfirmDialog
            onContinue={() => setShowCancelConfirm(false)}
            onConfirmCancel={handleCancelProcessing}
          />
        )}
      </div>
    </div>
  );
}
