import { useState } from "react";
import { useSpring, animated } from "@react-spring/three";
import Panel from "./Panel";

export default function TuckEndBox() {
  const [open, setOpen] = useState(false);

  const front = useSpring({ rotation: [open ? -Math.PI / 2 : 0, 0, 0] });
  const top   = useSpring({ rotation: [open ? 0 : -Math.PI / 2, 0, 0] });
  const left  = useSpring({ rotation: [0, open ? Math.PI / 2 : 0, 0] });
  const right = useSpring({ rotation: [0, open ? -Math.PI / 2 : 0, 0] });

  return (
    <group onClick={() => setOpen(!open)}>
      {/* Bottom */}
      <Panel width={2} height={2} color="#ffb703" rotation={[-Math.PI / 2, 0, 0]} />

      {/* Front */}
      <group position={[0, 0, -1]}>
        <animated.group rotation={front.rotation}>
          <group position={[0, 1, 0]}>
            <Panel width={2} height={2} color="#8ecae6" />
          </group>
        </animated.group>
      </group>

      {/* Back */}
      <Panel width={2} height={2} color="#219ebc" position={[0, 1, 1]} rotation={[0, Math.PI, 0]} />

      {/* Left */}
      <group position={[-1, 1, 0]}>
        <animated.group rotation={left.rotation}>
          <Panel width={2} height={2} color="#fb8500" rotation={[0, Math.PI / 2, 0]} />
        </animated.group>
      </group>

      {/* Right */}
      <group position={[1, 1, 0]}>
        <animated.group rotation={right.rotation}>
          <Panel width={2} height={2} color="#023047" rotation={[0, -Math.PI / 2, 0]} />
        </animated.group>
      </group>

      {/* Top */}
      <group position={[0, 2, 0]}>
        <animated.group rotation={top.rotation}>
          <Panel width={2} height={2} color="#90be6d" />
        </animated.group>
      </group>
    </group>
  );
}