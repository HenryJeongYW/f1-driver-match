import Link from "next/link";

export default function IntroPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] flex flex-col relative overflow-hidden">
      {/* 상단 40% 데코레이션 영역 */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {/* 최상단 빨간 라인 */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-[#E10600]" />
        {/* 최하단 빨간 라인 */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#E10600]" />

        {/* 텔레메트리 그리드 — 상단 40% */}
        <svg
          className="absolute top-0 left-0 w-full opacity-[0.04]"
          style={{ height: "40%" }}
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="tele-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#E10600" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tele-grid)" />
        </svg>

        {/* F1 차량 실루엣 SVG — 상단 영역 중앙 */}
        <svg
          viewBox="0 0 500 160"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl opacity-[0.07]"
          style={{ height: "38%" }}
          xmlns="http://www.w3.org/2000/svg"
          fill="#E10600"
        >
          {/* 단순화된 F1 차 사이드 실루엣 */}
          <path d="M60,110 L80,70 L110,55 L160,50 L200,48 L240,48 L280,50 L310,55 L340,70 L370,85 L400,90 L430,92 L450,95 L460,105 L440,108 L420,106 L400,108 L370,110 Z" />
          <ellipse cx="130" cy="112" rx="30" ry="14" />
          <ellipse cx="350" cy="112" rx="30" ry="14" />
          <path d="M170,50 L175,30 L200,25 L220,28 L225,50 Z" />
          <path d="M60,110 L40,108 L20,100 L15,90 L30,85 L60,88 Z" />
          <path d="M440,92 L455,80 L475,78 L490,85 L485,95 L460,98 Z" />
        </svg>

        {/* 텔레메트리 라인 — 상단 하단부 */}
        <svg
          className="absolute opacity-[0.06]"
          style={{ top: "calc(40% - 60px)", left: 0, width: "100%", height: "80px" }}
          viewBox="0 0 800 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polyline
            points="0,60 80,60 100,20 130,20 150,55 200,55 220,10 260,10 280,55 340,55 360,30 400,30 420,60 480,60 500,15 540,15 560,60 620,60 640,35 680,35 700,60 800,60"
            fill="none"
            stroke="#E10600"
            strokeWidth="1.5"
          />
        </svg>

        {/* 사이드 스트라이프 */}
        <div
          className="absolute -right-20 top-0 w-48 h-[45%] opacity-[0.03] bg-[#E10600]"
          style={{ transform: "skewX(-12deg)" }}
        />
      </div>

      {/* 콘텐츠 — 화면 하단 60% */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-16 px-4">
        <div className="max-w-lg mx-auto w-full flex flex-col items-center gap-7 text-center">
          {/* 라벨 */}
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-[#E10600]" />
            <span className="font-orbitron text-[#E10600] text-xs tracking-widest uppercase">
              F1 Driver Match
            </span>
            <div className="h-px w-8 bg-[#E10600]" />
          </div>

          {/* 메인 헤드라인 */}
          <div className="flex flex-col gap-3">
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              내 <span className="font-orbitron">F1</span><br />
              <span className="text-[#E10600]">드라이버</span>는<br />
              누구?
            </h1>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              15가지 F1 상황으로 알아보는<br />
              나와 딱 맞는 2026 그리드 드라이버
            </p>
          </div>

          {/* 통계 */}
          <div className="flex gap-8 text-center">
            <div>
              <div className="font-orbitron text-2xl text-white font-bold">25</div>
              <div className="text-gray-500 text-xs mt-1">드라이버</div>
            </div>
            <div className="w-px bg-gray-800" />
            <div>
              <div className="font-orbitron text-2xl text-white font-bold">15</div>
              <div className="text-gray-500 text-xs mt-1">질문</div>
            </div>
            <div className="w-px bg-gray-800" />
            <div>
              <div className="font-orbitron text-2xl text-white font-bold">2026</div>
              <div className="text-gray-500 text-xs mt-1">그리드</div>
            </div>
          </div>

          {/* CTA 버튼 */}
          <Link
            href="/quiz"
            className="group relative inline-flex items-center gap-3 py-3 px-8 bg-[#E10600] text-white font-bold text-base tracking-wide rounded-none transition-opacity hover:opacity-90"
          >
            <span>시작하기</span>
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>

          <p className="text-gray-600 text-xs">약 2분 소요 · 입문자 환영</p>
        </div>
      </div>
    </main>
  );
}
