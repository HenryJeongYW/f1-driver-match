import type { DriverProfile } from "@/data/drivers";

interface RadarChartProps {
  values: DriverProfile; // [aggression, consistency, technical, emotion, narrative, teamPlayer, legacy, rebel]
  color: string;
  size?: number;
}

const CX = 160;
const CY = 160;
const MAX_R = 95;
const N = 8;
const LABELS = ["공격성", "안정성", "기술형", "감정표현", "서사형", "팀플레이", "레거시", "반항기"];
const GRID_LEVELS = [2, 4, 6, 8, 10];

function axisAngle(i: number): number {
  return (i / N) * Math.PI * 2 - Math.PI / 2;
}

function toXY(r: number, i: number): [number, number] {
  const a = axisAngle(i);
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

function polygonPoints(radii: number[]): string {
  return radii
    .map((r, i) => toXY(r, i).join(","))
    .join(" ");
}

function labelAnchor(i: number): "middle" | "start" | "end" {
  if (i === 0 || i === 4) return "middle";
  if (i === 1 || i === 2 || i === 3) return "start";
  return "end";
}

function labelDY(i: number): string {
  if (i === 0) return "-10";
  if (i === 1 || i === 7) return "-4";
  if (i === 2 || i === 6) return "4";
  if (i === 3 || i === 5) return "12";
  return "18";
}

export default function RadarChart({ values, color, size = 320 }: RadarChartProps) {
  const dataRadii = values.map((v) => (v / 10) * MAX_R);

  return (
    <svg
      viewBox="0 0 320 320"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", maxWidth: "100%" }}
    >
      {/* Grid hexagons */}
      {GRID_LEVELS.map((level) => {
        const r = (level / 10) * MAX_R;
        return (
          <polygon
            key={level}
            points={polygonPoints(Array(N).fill(r))}
            fill="none"
            stroke="#2A2A2A"
            strokeWidth="1"
          />
        );
      })}

      {/* Axis lines */}
      {Array.from({ length: N }).map((_, i) => {
        const [x, y] = toXY(MAX_R, i);
        return (
          <line
            key={i}
            x1={CX}
            y1={CY}
            x2={x}
            y2={y}
            stroke="#2A2A2A"
            strokeWidth="1"
          />
        );
      })}

      {/* Data polygon fill */}
      <polygon
        points={polygonPoints(dataRadii)}
        fill={color}
        fillOpacity="0.2"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Data points */}
      {dataRadii.map((r, i) => {
        const [x, y] = toXY(r, i);
        return (
          <circle key={i} cx={x} cy={y} r="3.5" fill={color} />
        );
      })}

      {/* Labels */}
      {LABELS.map((label, i) => {
        const [x, y] = toXY(MAX_R + 26, i);
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor={labelAnchor(i)}
            dy={labelDY(i)}
            fontSize="11"
            fill="#888888"
            fontFamily="'Pretendard Variable', 'Pretendard', sans-serif"
          >
            {label}
          </text>
        );
      })}

      {/* Value numbers at data points */}
      {values.map((v, i) => {
        const r = dataRadii[i];
        const [x, y] = toXY(r + 12, i);
        if (v === 0) return null;
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            dy="4"
            fontSize="9"
            fill={color}
            fontFamily="'Orbitron', monospace"
            fontWeight="700"
          >
            {v}
          </text>
        );
      })}
    </svg>
  );
}
