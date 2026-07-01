import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import TuckEndBox from "./components/TuckEndBox";

export default function Scene() {
  return (
    <Canvas camera={{ position: [4, 4, 6], fov: 50 }}>
      <color attach="background" args={["#202025"]} />
      <ambientLight intensity={2} />
      <directionalLight position={[5, 5, 5]} intensity={3} />
      <TuckEndBox />
      <OrbitControls />
    </Canvas>
  );
}