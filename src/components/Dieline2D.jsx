export default function Dieline2D() {
  const cell = 80;
  const colors = {
    front: "#8ecae6",
    back: "#219ebc",
    left: "#fb8500",
    right: "#023047",
    top: "#90be6d",
    bottom: "#ffb703",
  };

  // Pick readable text color based on background brightness
  const textColor = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 140 ? "#111" : "#fff";
  };

  const panels = [
    { key: "left",   x: 0,        y: cell,     color: colors.left },
    { key: "front",  x: cell,     y: cell,     color: colors.front },
    { key: "right",  x: cell * 2, y: cell,     color: colors.right },
    { key: "back",   x: cell * 3, y: cell,     color: colors.back },
    { key: "bottom", x: cell,     y: 0,        color: colors.bottom },
    { key: "top",    x: cell,     y: cell * 2, color: colors.top },
  ];

  const width = cell * 4;
  const height = cell * 3;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {panels.map((p) => (
        <g key={p.key}>
          <rect
            x={p.x}
            y={p.y}
            width={cell}
            height={cell}
            fill={p.color}
            stroke="#000"
            strokeWidth="1"
            strokeDasharray="4 2"
          />
          <text
            x={p.x + cell / 2}
            y={p.y + cell / 2}
            fill={textColor(p.color)}
            fontSize="12"
            fontWeight="600"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ textTransform: "capitalize" }}
          >
            {p.key}
          </text>
        </g>
      ))}
    </svg>
  );
}