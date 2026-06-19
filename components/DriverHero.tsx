"use client";

import { useState } from "react";
import TeamLogo from "./TeamLogo";
import type { TeamId } from "@/data/drivers";

const FLAG_TO_CODE: Record<string, string> = {
  "🇳🇱": "NLD", "🇫🇷": "FRA", "🇬🇧": "GBR", "🇦🇺": "AUS",
  "🇲🇨": "MCO", "🇮🇹": "ITA", "🇪🇸": "ESP", "🇨🇦": "CAN",
  "🇦🇷": "ARG", "🇹🇭": "THA", "🇳🇿": "NZL", "🇸🇪": "SWE",
  "🇩🇪": "GER", "🇧🇷": "BRA", "🇲🇽": "MEX", "🇫🇮": "FIN",
  "🇯🇵": "JPN",
};

interface DriverHeroProps {
  photoUrl: string;
  driverName: string;
  shortName: string;
  team: string;
  teamId: TeamId;
  teamColor: string;
  flag: string;
}

export default function DriverHero({
  photoUrl,
  driverName,
  shortName,
  team,
  teamId,
  teamColor,
  flag,
}: DriverHeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        height: "380px",
        background: `linear-gradient(160deg, ${teamColor}44 0%, ${teamColor}18 50%, #0A0A0A 100%)`,
      }}
    >
      {/* 배경 그리드 */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={teamColor} strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      {/* 드라이버 투명 PNG — 중앙, 머리 위 여백 확보 */}
      {!imgError ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photoUrl}
          alt={driverName}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 object-contain object-bottom"
          style={{ height: "88%", maxWidth: "100%" }}
          onError={() => setImgError(true)}
        />
      ) : (
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 font-orbitron font-bold select-none"
          style={{
            fontSize: "clamp(4rem, 18vw, 8rem)",
            color: teamColor,
            opacity: 0.15,
            lineHeight: 1,
          }}
        >
          {shortName}
        </span>
      )}

      {/* 하단 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />

      {/* 팀 로고 + 팀명 (왼쪽 하단) */}
      <div className="absolute bottom-0 left-0 p-4 flex items-center gap-2.5">
        <TeamLogo teamId={teamId} size={28} />
        <span className="text-white text-sm font-medium opacity-80 tracking-wide">{team}</span>
      </div>

      {/* 국가 코드 (오른쪽 상단) */}
      <div className="absolute top-3 right-3 font-mono text-xs tracking-widest text-white/50">
        {FLAG_TO_CODE[flag] ?? flag}
      </div>
    </div>
  );
}
