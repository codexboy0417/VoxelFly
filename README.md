# VoxelFly

A React, Vite, and Three.js web application prototype designed for single-pass aerial drone video to 3D spatial reconstruction workflows (referenced in the interface as SIH26158). The application provides an interactive WebGL onboarding environment, a reconstruction workspace, a multi-stage drone footage upload and configuration pipeline, and an analytics dashboard for telemetry and model quality visualization.

---

## Overview and Research Context

Conventional multi-pass aerial photogrammetry often requires multiple flight passes, large raw image datasets, and extended post-processing cycles. VoxelFly is structured around a single-pass drone video reconstruction concept: taking continuous aerial video (`MP4`, `MOV`, or `WEBM`), extracting and filtering optimal keyframes, estimating camera pose and depth, generating point clouds and textured meshes, and georeferencing the resulting 3D asset (`GLB`, `OBJ`, or `PLY`) in standard spatial coordinate systems (`WGS84`, `UTM`, or local coordinates).

At its current stage, the repository implements the client-side user interface, 3D WebGL background visualization, upload validation, reconstruction workflow simulation, and static analytics modules. Server-side computer vision, photogrammetry, and persistent 3D model storage are not yet implemented.

---

## Technology Stack

- **Frontend Framework:** React 19 (`react`, `react-dom`)
- **Build Tooling:** Vite 8 (`vite`, `@vitejs/plugin-react`)
- **Styling:** CSS Modules, component stylesheets, and Tailwind CSS 4 (`@tailwindcss/vite`)
- **3D Rendering:** Three.js (`three`), React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), and Postprocessing (`@react-three/postprocessing`)
- **Animation and Icons:** GSAP (`gsap`), Lucide React (`lucide-react`)
- **Linting:** Oxlint (`oxlint`)

---

## Implemented Architecture

### 1. Application Flow (`src/App.jsx`)
Manages three sequential client-side interface states:
1. `SplashScreen`: GSAP-animated brand introduction.
2. `LoginPage`: Interactive Three.js background paired with a glassmorphic login card.
3. `Dashboard`: Main workspace containing the upload workflow, project status views, and analytics page.

### 2. Interactive 3D Scene (`src/scenes/BackgroundScene.jsx`)
Renders a real-time Three.js scene behind the login interface using React Three Fiber:
- Loads a terrain model (`/models/land/6f9d610206c245478b07f32b4451cf09.gltf`) with slow turntable rotation.
- Animates an orbiting drone model (`/models/drone/54615efde3654019b93a74fae1431067.gltf`) along an elliptical trajectory with banking and pitch orientation.
- Applies pointer-tracked parallax damping to the scene group.

### 3. Upload and Simulated Reconstruction Pipeline (`src/components/dashboard/VideoUploadModal.jsx`, `src/utils/processingSimulator.js`)
Provides a four-step workflow (`Upload`, `Configure`, `Preview`, `Process`):
- **Client-Side Validation:** Accepts `.mp4`, `.mov`, and `.webm` files up to `500 MB` and extracts video resolution and duration via browser media metadata.
- **Configuration Options:** Supports quality selection (`Standard`, `High`, `Ultra`), output format (`GLB`, `OBJ`, `PLY`), coordinate reference system (`WGS84`, `UTM`, `Local Coordinate System`), and processing toggles (AI frame filtering, textured model generation, orthomosaic output).
- **Demo Pipeline Simulation:** Executes a timed 10-stage client-side simulation (`Video Ingest`, `Keyframe Extraction`, `AI Frame Selection`, `Camera Pose Estimation`, `Depth Estimation`, `Point Cloud Generation`, `Mesh Reconstruction`, `Texture Generation`, `GPS / RTK Georeferencing`, and `Quality Check`) controlled by `DEMO_PROCESSING_MODE = true`.

### 4. Analytics and Telemetry Interface (`src/components/dashboard/Analytics.jsx`, `src/data/analyticsData.js`, `src/types.js`)
Displays simulated operational datasets across multiple diagnostic panels:
- Reconstruction accuracy and processing duration curves across selectable time ranges (`7 Days`, `30 Days`, `3 Months`, `Custom`).
- Job status distribution and single-pass vs. multi-pass efficiency comparison metrics.
- Quality metrics (geometry, georeferencing, texture, completeness, camera alignment, and point cloud density).
- AI feature detection breakdown, UAV telemetry (`AERO_UAV_04`), simulated GIS coverage map with zoom controls, compute utilization trends, and project benchmark tables.

---

## Repository Structure

```text
VoxelFly/
  index.html                        Application entry HTML
  package.json                      Project dependencies and npm scripts
  vite.config.js                    Vite and Tailwind plugin configuration
  public/
    assets/dashboard/               Dashboard background imagery
    models/                         glTF terrain and drone 3D models with textures
  src/
    App.jsx                         Root view state controller
    main.jsx                        React DOM mount entry
    types.js                        JSDoc type definitions for analytics data
    data/
      analyticsData.js              Mock telemetry, KPI, and benchmark datasets
    scenes/
      BackgroundScene.jsx           Three.js terrain and orbiting drone scene
    utils/
      processingSimulator.js        Demo-mode 10-stage pipeline simulator
    components/
      SplashScreen.jsx              GSAP startup splash screen
      LoginPage.jsx                 3D canvas and login layout wrapper
      LoginCard.jsx                 Authentication card UI
      dashboard/
        Dashboard.jsx               Dashboard layout and view router
        Sidebar.jsx                 Navigation sidebar
        Topbar.jsx                  Search and user profile header
        HeroSection.jsx             Video upload trigger and summary banner
        WorkflowCards.jsx           Four-stage workflow overview
        RecentProjects.jsx          Filterable mock project list
        ActivityCard.jsx            Daily activity bar chart
        ProcessingCard.jsx          Active job stage tracker
        StatsSection.jsx            Aggregate storage and project metrics
        VideoUploadModal.jsx        Upload, configuration, and simulation modal
        Analytics.jsx               Full telemetry and quality analytics view
```

---

## Local Setup

### Prerequisites
- Node.js (LTS recommended) and npm

### Commands
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## Current Limitations and Pending Work

The following components are currently simulated or unimplemented and remain under active development:

- **Backend Reconstruction Service:** The reconstruction engine (`POST /api/reconstruction/jobs` placeholder referenced in `Dashboard.jsx` and `processingSimulator.js`) is not yet connected; processing currently runs as a front-end demo simulation (`DEMO_PROCESSING_MODE = true`).
- **3D Model Viewer and Exporter:** `Open 3D Viewer` and `Export Model` actions in the upload completion screen remain disabled until backend output artifacts are available.
- **Navigation Routes:** Only `Dashboard` and `Analytics` render dedicated views; `Projects`, `Upload & Reconstruct`, `3D Viewer`, `3D Editor`, `Export`, `AI Tools`, and `Settings` currently fall back to the main dashboard view.
- **Authentication and Persistence:** Login credentials are not validated against an authentication backend, and dashboard project records use static client-side data.

---

# **PROJECT STATUS: STILL PENDING (INCOMPLETE)**
