import { DoubleSide } from "three";

export default function Panel({
  width = 2,
  height = 2,
  color = "#d9a066",
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  children,
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color={color}
          side={DoubleSide}
        />
      </mesh>

      {children}
    </group>
  );
}