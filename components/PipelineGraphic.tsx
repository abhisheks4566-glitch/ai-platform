// components/PipelineGraphic.tsx
// Custom-built inline SVG (no external assets). The connecting path is
// shared between the visible <path> stroke and the CSS offset-path used to
// move the packet dot, so they always stay perfectly aligned.

const PATH_D = 'M20,140 C80,40 160,220 220,90 C260,10 300,150 360,70';

const NODES = [
  { x: 20, y: 140, label: 'INGEST' },
  { x: 220, y: 90, label: 'INFER' },
  { x: 360, y: 70, label: 'ROUTE' },
];

export default function PipelineGraphic() {
  return (
    <div
      className="relative w-full max-w-[420px] aspect-[380/220]"
      role="img"
      aria-label="Diagram of three connected pipeline nodes — ingest, infer, route — with data flowing between them"
    >
      <svg
        viewBox="0 0 380 220"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={PATH_D}
          fill="none"
          stroke="#232B35"
          strokeWidth="2"
        />
        <path
          d={PATH_D}
          fill="none"
          stroke="#FF8A3D"
          strokeWidth="2"
          strokeDasharray="4 7"
          opacity="0.55"
        />
        {NODES.map((n) => (
          <g key={n.label}>
            <circle
              cx={n.x}
              cy={n.y}
              r="7"
              fill="#121821"
              stroke="#5EE6C8"
              strokeWidth="1.5"
            />
            <circle cx={n.x} cy={n.y} r="2.5" fill="#5EE6C8" />
            <text
              x={n.x}
              y={n.y + 24}
              textAnchor="middle"
              fontFamily="var(--font-plex-mono)"
              fontSize="10"
              letterSpacing="0.08em"
              fill="#8B97A6"
            >
              {n.label}
            </text>
          </g>
        ))}

        {/* Packet dot travels the same path via native CSS Motion Path.
            Living inside the <svg>, it scales with the viewBox like every
            other node, so it never drifts off the line responsively. */}
        <circle
          aria-hidden="true"
          r="4"
          fill="#FF8A3D"
          className="packet-dot"
          style={{ offsetPath: `path('${PATH_D}')` }}
        />
      </svg>
    </div>
  );
}
