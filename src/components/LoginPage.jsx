import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { PerspectiveCamera } from "@react-three/drei";

import BackgroundScene from "../scenes/BackgroundScene";
import LoginCard from "./LoginCard";

export default function LoginPage({ onLogin }) {
  return (
    <main className="login-page">

      {/* 3D BACKGROUND */}

      <div className="scene-layer">

        <Canvas
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
          }}
        >

          <PerspectiveCamera
            makeDefault
            position={[0, 4, 14]}
            fov={45}
          />

          <Suspense fallback={null}>
            <BackgroundScene />
          </Suspense>

        </Canvas>

      </div>

      {/* DARK OVERLAY */}

      <div className="scene-overlay"></div>

      {/* LOGIN */}

      <div className="login-ui">

        <LoginCard onLogin={onLogin} />

      </div>

    </main>
  );
}