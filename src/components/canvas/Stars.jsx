import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { inSphere } from "maath/random";

function Stars() {
  const ref = useRef();
  const [sphere] = useState(() => inSphere(new Float32Array(1667 * 3), { radius: 1.2 }));

  useFrame((_, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <Points ref={ref} positions={sphere} stride={3}>
      <PointMaterial transparent color="#f272c8" size={0.002} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

export default function StarsCanvas() {
  return (
    <Canvas dpr={1} camera={{ position: [0, 0, 1] }}>
      <Stars />
    </Canvas>
  );
}
