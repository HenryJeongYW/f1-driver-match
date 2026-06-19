"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { QUESTIONS } from "@/data/questions";
import type { DimensionWeights, QuestionOption } from "@/data/questions";
import { calculateMatches, encodeResults } from "@/lib/scoring";

const ZERO_VECTOR: DimensionWeights = [0, 0, 0, 0, 0, 0, 0, 0];
const OPTION_LABELS = ["A", "B", "C", "D"] as const;
const CATEGORY_LABELS = ["RACING STYLE", "RACING STYLE", "RACING STYLE", "RACING STYLE", "RACING STYLE",
  "PHILOSOPHY", "PHILOSOPHY", "PHILOSOPHY", "PHILOSOPHY", "PHILOSOPHY",
  "TEAM", "TEAM", "TEAM", "TEAM", "TEAM"] as const;

function addWeights(a: DimensionWeights, b: DimensionWeights): DimensionWeights {
  return a.map((v, i) => v + b[i]) as DimensionWeights;
}

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function QuizFlow() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [userVector, setUserVector] = useState<DimensionWeights>(ZERO_VECTOR);
  const [direction, setDirection] = useState(1);

  const question = QUESTIONS[currentIndex];
  const progressWidth = ((currentIndex + 1) / QUESTIONS.length) * 100;

  // Re-shuffle only when the question changes. QUESTIONS is a static constant so
  // `question` is a stable reference per index — no exhaustive-deps issue.
  const shuffledOptions: QuestionOption[] = useMemo(
    () => shuffle(question.options),
    [question]
  );

  function handleSelect(shuffledIdx: number) {
    if (selected !== null) return;
    setSelected(shuffledIdx);

    const newVector = addWeights(userVector, shuffledOptions[shuffledIdx].weights);

    setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        setDirection(1);
        setCurrentIndex((i) => i + 1);
        setSelected(null);
        setUserVector(newVector);
      } else {
        const matches = calculateMatches(newVector);
        const top = matches[0];
        const qs = encodeResults(matches);
        router.push(`/result/${top.driver.id}?${qs}`);
      }
    }, 420);
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      {/* 최상단 진행 바 2px */}
      <div className="w-full h-[2px] bg-[#1A1A1A]">
        <motion.div
          className="h-full bg-[#E10600]"
          animate={{ width: `${progressWidth}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* 헤더 */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2 max-w-2xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <span className="font-orbitron text-[#E10600] text-xs tracking-widest">
            F1 DRIVER MATCH
          </span>
          <span className="font-mono text-[10px] tracking-widest text-white/30 uppercase">
            {CATEGORY_LABELS[currentIndex]}
          </span>
        </div>
        <span className="font-mono text-white/30 text-xs">
          {(currentIndex + 1).toString().padStart(2, "0")} / {QUESTIONS.length.toString().padStart(2, "0")}
        </span>
      </div>

      {/* 질문 카드 */}
      <div className="flex-1 flex items-center justify-center px-4 py-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ x: direction * 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction * -60, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full max-w-xl"
          >
            {/* 컨텍스트 + 질문 */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="font-orbitron text-xs text-white bg-[#E10600] px-2.5 py-0.5 tracking-wider">
                  {question.id.toString().padStart(2, "0")}
                </div>
              </div>
              <p className="text-white/40 text-sm mb-1.5 leading-relaxed">
                {question.context}
              </p>
              <h2 className="text-white text-base md:text-lg font-bold leading-relaxed">
                {question.question}
              </h2>
            </div>

            {/* 선택지 */}
            <div className="flex flex-col gap-2">
              {shuffledOptions.map((option, idx) => {
                const isSelected = selected === idx;
                const isDisabled = selected !== null && !isSelected;

                return (
                  <motion.button
                    key={option.text}
                    onClick={() => handleSelect(idx)}
                    disabled={selected !== null}
                    whileHover={selected === null ? { x: 4 } : {}}
                    whileTap={selected === null ? { scale: 0.98 } : {}}
                    className="w-full text-left flex items-center gap-4 px-4 py-3.5 transition-all duration-200"
                    style={{
                      background: isSelected ? "rgba(225,6,0,0.08)" : "#111111",
                      borderLeft: isSelected ? "4px solid #E10600" : "1px solid rgba(255,255,255,0.08)",
                      borderTop: isSelected ? "none" : "1px solid rgba(255,255,255,0.08)",
                      borderRight: isSelected ? "none" : "1px solid rgba(255,255,255,0.08)",
                      borderBottom: isSelected ? "none" : "1px solid rgba(255,255,255,0.08)",
                      opacity: isDisabled ? 0.4 : 1,
                    }}
                  >
                    {/* A/B/C/D 레이블 */}
                    <span
                      className="font-mono text-xs w-5 shrink-0 font-bold"
                      style={{ color: isSelected ? "#E10600" : "rgba(255,255,255,0.25)" }}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    {/* 텍스트 */}
                    <span
                      className="text-sm leading-relaxed"
                      style={{
                        color: isSelected ? "#ffffff" : isDisabled ? "#444" : "#C8C8C8",
                      }}
                    >
                      {option.text}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
