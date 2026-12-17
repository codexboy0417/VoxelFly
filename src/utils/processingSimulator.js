/**
 * processingSimulator.js
 *
 * Isolated demo-mode processing simulation for AeroLYRA.
 *
 * DEMO_PROCESSING_MODE = true
 *
 * Replace startDemoProcessing with real backend calls when the
 * reconstruction API is available. Future shape:
 *
 *   POST /api/reconstruction/jobs
 *   { fileName, fileSize, duration, resolution, configuration }
 *
 *   Response: { jobId, status, progress, currentStage }
 *
 *   WebSocket/SSE: job progress updates
 */

export const DEMO_PROCESSING_MODE = true;

export const PIPELINE_STAGES = [
  { id: "ingest",       label: "Video Ingest",              duration: 2000  },
  { id: "keyframe",     label: "Keyframe Extraction",       duration: 3500  },
  { id: "ai_select",   label: "AI Frame Selection",         duration: 4000  },
  { id: "pose",         label: "Camera Pose Estimation",    duration: 5000  },
  { id: "depth",        label: "Depth Estimation",          duration: 5500  },
  { id: "pointcloud",  label: "Point Cloud Generation",     duration: 5000  },
  { id: "mesh",         label: "Mesh Reconstruction",       duration: 6000  },
  { id: "texture",      label: "Texture Generation",        duration: 4500  },
  { id: "georef",       label: "GPS / RTK Georeferencing",  duration: 3000  },
  { id: "quality",      label: "Quality Check",             duration: 2000  },
];

/**
 * Start a demo processing simulation.
 *
 * @param {Object} opts
 * @param {function(string)} opts.onStageChange  - called with stage id when stage starts
 * @param {function(number)} opts.onProgress     - called with overall 0-100 progress
 * @param {function(string)} opts.onStatusText   - called with human-readable stage description
 * @param {function()}       opts.onComplete     - called when all stages finish
 * @param {function()}       opts.isCancelled    - returns true if job was cancelled
 * @returns {function} cancel - call to abort the simulation
 */
export function startDemoProcessing({ onStageChange, onProgress, onStatusText, onComplete, isCancelled }) {
  const totalDuration = PIPELINE_STAGES.reduce((sum, s) => sum + s.duration, 0);
  let elapsed = 0;
  let stageIndex = 0;
  let cancelled = false;
  let timeoutId = null;

  const TICK_MS = 120;

  const statusTexts = {
    ingest:      "Ingesting raw drone video footage...",
    keyframe:    "Extracting high-quality keyframes...",
    ai_select:   "AI selecting optimal reconstruction frames...",
    pose:        "Estimating camera pose and trajectory...",
    depth:       "Computing depth maps for each keyframe...",
    pointcloud:  "Generating dense 3D point cloud...",
    mesh:        "Reconstructing surface mesh geometry...",
    texture:     "Baking high-resolution texture maps...",
    georef:      "Applying GPS / RTK georeferencing data...",
    quality:     "Running quality verification checks...",
  };

  function tick() {
    if (cancelled || (typeof isCancelled === "function" && isCancelled())) {
      cancelled = true;
      return;
    }

    elapsed += TICK_MS;

    // Determine current stage
    let acc = 0;
    let newStageIndex = 0;
    for (let i = 0; i < PIPELINE_STAGES.length; i++) {
      acc += PIPELINE_STAGES[i].duration;
      if (elapsed < acc) {
        newStageIndex = i;
        break;
      }
      newStageIndex = i;
    }

    if (newStageIndex !== stageIndex) {
      stageIndex = newStageIndex;
      onStageChange(PIPELINE_STAGES[stageIndex].id);
      onStatusText(statusTexts[PIPELINE_STAGES[stageIndex].id]);
    }

    const progress = Math.min(Math.round((elapsed / totalDuration) * 100), 99);
    onProgress(progress);

    if (elapsed >= totalDuration) {
      onProgress(100);
      setTimeout(() => {
        if (!cancelled) onComplete();
      }, 400);
      return;
    }

    timeoutId = setTimeout(tick, TICK_MS);
  }

  // Start first stage immediately
  onStageChange(PIPELINE_STAGES[0].id);
  onStatusText(statusTexts[PIPELINE_STAGES[0].id]);
  onProgress(0);
  timeoutId = setTimeout(tick, TICK_MS);

  return function cancel() {
    cancelled = true;
    if (timeoutId) clearTimeout(timeoutId);
  };
}

/** Format seconds as mm:ss */
export function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/** Format bytes to human-readable size */
export function formatBytes(bytes) {
  if (!bytes || bytes === 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(0)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

/** Get uppercased format label from File */
export function getFormatLabel(file) {
  const ext = file.name.split(".").pop()?.toUpperCase() || "";
  if (ext) return ext;
  const mime = file.type || "";
  if (mime.includes("mp4")) return "MP4";
  if (mime.includes("quicktime")) return "MOV";
  if (mime.includes("webm")) return "WEBM";
  return "VIDEO";
}
