import Link from "next/link";
import { notFound } from "next/navigation";
import { getDriver } from "@/data/drivers";
import ShareButton from "@/components/ShareButton";
import DriverHero from "@/components/DriverHero";
import RadarChart from "@/components/RadarChart";
import TeamLogo from "@/components/TeamLogo";

interface Props {
  params: Promise<{ driverId: string }>;
  searchParams: Promise<{ pct?: string; r2?: string; r2p?: string; r3?: string; r3p?: string }>;
}

export default async function ResultPage({ params, searchParams }: Props) {
  const { driverId } = await params;
  const sp = await searchParams;

  const driver = getDriver(driverId);
  if (!driver) notFound();

  const pct = Number(sp.pct ?? 82);
  const r2Driver = sp.r2 ? getDriver(sp.r2) : null;
  const r2pct = Number(sp.r2p ?? 0);
  const r3Driver = sp.r3 ? getDriver(sp.r3) : null;
  const r3pct = Number(sp.r3p ?? 0);

  return (
    <main className="min-h-screen flex flex-col items-center" style={{ background: "#0A0A0A" }}>
      {/* 상단 팀 컬러 바 */}
      <div className="w-full h-1" style={{ background: driver.teamColor }} />

      <div className="w-full max-w-lg flex flex-col">

      {/* 드라이버 히어로 이미지 */}
      <DriverHero
        photoUrl={driver.photoUrl}
        driverName={driver.name}
        shortName={driver.shortName}
        team={driver.team}
        teamId={driver.teamId}
        teamColor={driver.teamColor}
        flag={driver.flag}
      />

      <div className="flex-1 flex flex-col px-4 py-6 max-w-xl mx-auto w-full gap-6">
        {/* 궁합 % + 드라이버 이름 */}
        <div>
          <div className="flex items-end gap-2">
            <span
              className="font-orbitron font-bold leading-none"
              style={{
                fontSize: "clamp(3.5rem, 18vw, 5.5rem)",
                color: driver.teamColor,
              }}
            >
              {pct}%
            </span>
            <span className="text-gray-400 text-sm mb-2">일치</span>
          </div>
          <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white mt-2 leading-tight">
            {driver.name}
          </h1>
          <p className="text-gray-400 text-sm mt-1">{driver.tagline}</p>
        </div>

        {/* 구분선 */}
        <div className="h-px" style={{ background: `${driver.teamColor}33` }} />

        {/* 드라이버 설명 */}
        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
          {driver.description}
        </p>

        {/* 드라이버 서사 */}
        <div className="border-l-2 pl-4" style={{ borderColor: driver.teamColor }}>
          <p className="font-orbitron text-xs tracking-widest text-gray-600 uppercase mb-2">
            Driver Story
          </p>
          <p className="text-white font-bold text-base leading-snug mb-3">
            {driver.narrative.headline}
          </p>
          <p className="text-gray-300 text-sm leading-relaxed mb-3">
            {driver.narrative.story}
          </p>
          <p
            className="text-gray-500 text-xs italic leading-relaxed border-t pt-3"
            style={{ borderColor: `${driver.teamColor}33` }}
          >
            &ldquo;{driver.narrative.keyMoment}&rdquo;
          </p>
        </div>

        {/* 레이더 차트 */}
        <div>
          <p className="font-orbitron text-xs tracking-widest text-gray-600 uppercase mb-4">
            Driver Profile
          </p>
          <div className="flex justify-center">
            <RadarChart values={driver.profile} color={driver.teamColor} size={280} />
          </div>
        </div>

        {/* 구분선 */}
        <div className="h-px" style={{ background: `${driver.teamColor}22` }} />

        {/* 다른 매치 드라이버 */}
        {(r2Driver || r3Driver) && (
          <div>
            <p className="font-orbitron text-xs tracking-widest text-gray-600 uppercase mb-3">
              Other Matches
            </p>
            <div className="flex gap-3">
              {r2Driver && (
                <div
                  className="flex-1 p-3 flex flex-col gap-1.5"
                  style={{
                    background: "#111",
                    border: `1px solid ${r2Driver.teamColor}44`,
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <TeamLogo teamId={r2Driver.teamId} size={14} />
                    <span className="text-gray-500 text-xs truncate">{r2Driver.team}</span>
                  </div>
                  <span
                    className="font-orbitron text-xl font-bold"
                    style={{ color: r2Driver.teamColor }}
                  >
                    {r2pct}%
                  </span>
                  <span className="text-white text-sm font-bold leading-tight">
                    {r2Driver.name}
                  </span>
                </div>
              )}
              {r3Driver && (
                <div
                  className="flex-1 p-3 flex flex-col gap-1.5"
                  style={{
                    background: "#111",
                    border: `1px solid ${r3Driver.teamColor}44`,
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <TeamLogo teamId={r3Driver.teamId} size={14} />
                    <span className="text-gray-500 text-xs truncate">{r3Driver.team}</span>
                  </div>
                  <span
                    className="font-orbitron text-xl font-bold"
                    style={{ color: r3Driver.teamColor }}
                  >
                    {r3pct}%
                  </span>
                  <span className="text-white text-sm font-bold leading-tight">
                    {r3Driver.name}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 공유 & 다시하기 */}
        <div className="flex flex-col gap-3 pt-2">
          <ShareButton pct={pct} driverName={driver.name} teamColor={driver.teamColor} />
          <Link
            href="/quiz"
            className="w-full py-4 text-center text-gray-400 text-sm border border-gray-800 hover:border-gray-600 transition-colors"
          >
            다시 테스트하기
          </Link>
        </div>

        {/* 하단 로고 */}
        <div className="flex items-center justify-center gap-2 pt-2 pb-4">
          <div className="h-px w-6 bg-[#E10600]" />
          <span className="font-orbitron text-[#E10600] text-xs tracking-widest">
            F1 DRIVER MATCH
          </span>
          <div className="h-px w-6 bg-[#E10600]" />
        </div>
      </div>

      </div>
    </main>
  );
}
