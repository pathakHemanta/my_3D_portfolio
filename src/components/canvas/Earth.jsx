import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Earth({ onReady }) {
  const { scene } = useGLTF("/planet/scene.glb");
  useEffect(() => onReady(true), [onReady]);
  return <primitive object={scene} scale={2.5} />;
}

export default function EarthCanvas({ onReady }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ fov: 45, position: [-4, 0, 6] }}>
      <Suspense fallback={null}>
        <OrbitControls
          autoRotate
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
