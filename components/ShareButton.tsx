"use client";

interface ShareButtonProps {
  pct: number;
  driverName: string;
  teamColor: string;
}

export default function ShareButton({ pct, driverName, teamColor }: ShareButtonProps) {
  function handleShare() {
    const text = `나는 ${pct}% ${driverName}! 너는 누구야?`;
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: "내 F1 드라이버는?",
        text,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert("링크가 복사됐어!");
      });
    }
  }

  return (
    <button
      onClick={handleShare}
      className="w-full py-4 font-bold text-white text-sm tracking-wide"
      style={{ background: teamColor }}
    >
      나는 {pct}% {driverName}! 결과 공유하기
    </button>
  );
}
