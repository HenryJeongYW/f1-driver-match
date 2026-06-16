import type { TeamId } from "@/data/drivers";

interface TeamLogoProps {
  teamId: TeamId;
  size?: number;
  className?: string;
}

const TEAM_LOGO_URLS: Record<TeamId, string> = {
  "red-bull":
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/redbullracing/2026redbullracinglogowhite.webp",
  mclaren:
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/mclaren/2026mclarenlogowhite.webp",
  ferrari:
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/ferrari/2026ferrarilogowhite.webp",
  mercedes:
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/mercedes/2026mercedeslogowhite.webp",
  "aston-martin":
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/astonmartin/2026astonmartinlogowhite.webp",
  alpine:
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/alpine/2026alpinelogowhite.webp",
  williams:
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/williams/2026williamslogowhite.webp",
  haas:
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/haasf1team/2026haasf1teamlogowhite.webp",
  "racing-bulls":
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/racingbulls/2026racingbullslogowhite.webp",
  audi:
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/audi/2026audilogowhite.webp",
  cadillac:
    "https://media.formula1.com/image/upload/c_lfill,w_200/q_auto/v1740000001/common/f1/2026/cadillac/2026cadillaclogowhite.webp",
};

export default function TeamLogo({ teamId, size = 32, className }: TeamLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={TEAM_LOGO_URLS[teamId]}
      alt={teamId}
      width={size}
      height={size}
      style={{ width: size, height: "auto", objectFit: "contain" }}
      className={className}
    />
  );
}
