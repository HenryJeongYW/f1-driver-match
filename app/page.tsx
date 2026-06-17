import Link from "next/link";

export default function IntroPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* 배경 레이싱 스트라이프 */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#E10600]" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-[#E10600]" />
        <div
          className="absolute -right-32 top-1/4 w-64 h-[600px] opacity-5 bg-[#E10600]"
          style={{ transform: "skewX(-15deg)" }}
        />
        <div
          className="absolute -left-32 bottom-1/4 w-64 h-[600px] opacity-5 bg-[#E10600]"
          style={{ transform: "skewX(-15deg)" }}
        />
      </div>

      <div className="relative z-10 max-w-lg w-full flex flex-col items-center gap-8 text-center">
        {/* 라벨 */}
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-[#E10600]" />
          <span className="font-orbitron text-[#E10600] text-xs tracking-widest uppercase">
            F1 Driver Match
          </span>
          <div className="h-px w-8 bg-[#E10600]" />
        </div>

        {/* 메인 헤드라인 */}
        <div className="flex flex-col gap-4">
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
          className="group relative inline-flex items-center gap-3 px-12 py-4 bg-[#E10600] text-white font-bold text-base tracking-wide transition-opacity hover:opacity-90"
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
    </main>
  );
}
