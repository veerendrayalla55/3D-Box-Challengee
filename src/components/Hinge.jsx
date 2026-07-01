import { animated } from "@react-spring/three";

export default function Hinge({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  children,
}) {
  return (
    <group position={position}>
      <animated.group rotation={rotation}>
        {children}
      </animated.group>
    </group>
  );
}