import { Canvas } from "@react-three/fiber";
import { KeyboardControls } from "@react-three/drei";
import World from "./world/World";
import { controlsMap } from "./controls/FirstPersonController";
import { useState } from "react";
import "./styles/global.css";

export default function App() {
  const [exploring, setExploring] = useState(false);

  return (
    <main className="app">
      <header className="navigation">
        <h2>
          MY STORY<span>.</span>
        </h2>
        <p>AN INTERACTIVE 3D EXPERIENCE</p>
      </header>

      <KeyboardControls map={controlsMap}>
        <div className="world">
          <Canvas
            shadows
            camera={{ position: [0, 1.7, 8], fov: 70, near: 0.1, far: 100 }}
            dpr={[1, 1.5]}
          >
            <World />
          </Canvas>
        </div>
      </KeyboardControls>

      {!exploring && (
        <section className="intro">
          <p className="eyebrow">WELCOME TO MY WORLD</p>
          <h1>
            MY <span>STORY.</span>
          </h1>
          <p>Every world has a story. Come explore mine.</p>
          <button onClick={() => setExploring(true)}>ENTER MY WORLD →</button>
          <small>WASD TO MOVE · MOUSE TO LOOK · SHIFT TO RUN</small>
        </section>
      )}

      <footer className="footer">PRAVEEN P. · DEVELOPER &amp; CREATOR</footer>
    </main>
  );
}
