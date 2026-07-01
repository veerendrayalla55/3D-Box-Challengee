import Panel from "./Panel";

export default function Carton() {
  return (
    <group>
      <Panel
        width={2}
        height={2}
        color="#ffb703"
        rotation={[-Math.PI / 2, 0, 0]}
      />
    </group>
  );
}