import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Computer({ onReady }) {
  const { scene } = useGLTF("/desktop_pc/scene.glb");
  useEffect(() => onReady(true), [onReady]);

  return (
    <>
      <hemisphereLight intensity={0.15} groundColor="black" />
      <spotLight position={[-20, 50, 10]} angle={0.12} penumbra={1} />
      <pointLight />
      <primitive
        object={scene}
        scale={0.95}
        position={[0.86, -2.07, -1.338]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </>
  );
}

export default function ComputersCanvas({ onReady }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [20, 0, 5], fov: 25 }}>
      <Suspense fallback={null}>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computer onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
