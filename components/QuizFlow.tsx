"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { QUESTIONS } from "@/data/questions";
import type { DimensionWeights, QuestionOption } from "@/data/questions";
import { calculateMatches, encodeResults } from "@/lib/scoring";

const ZERO_VECTOR: DimensionWeights = [0, 0, 0, 0, 0, 0, 0, 0];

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
  const progress = (currentIndex / QUESTIONS.length) * 100;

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
      {/* 상단 진행 바 */}
      <div className="w-full h-1 bg-[#1A1A1A]">
        <motion.div
          className="h-full bg-[#E10600]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* 헤더 */}
      <div className="flex items-center justify-between px-4 py-4 max-w-2xl mx-auto w-full">
        <span className="font-orbitron text-[#E10600] text-xs tracking-widest">
          F1 DRIVER MATCH
        </span>
        <span className="font-orbitron text-gray-500 text-xs">
          {currentIndex + 1} / {QUESTIONS.length}
        </span>
      </div>

      {/* 질문 카드 */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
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
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="font-orbitron text-xs text-white bg-[#E10600] px-3 py-1">
                  {question.id.toString().padStart(2, "0")}
                </div>
              </div>
              <p className="text-gray-400 text-base mb-1 leading-relaxed">
                {question.context}
              </p>
              <h2 className="text-white text-base md:text-lg font-bold leading-relaxed">
                {question.question}
              </h2>
            </div>

            {/* 선택지 */}
            <div className="flex flex-col gap-3">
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
                    className="w-full text-left flex items-start gap-4 p-4 transition-all duration-200 relative group"
                    style={{
                      background: isSelected
                        ? "#E10600"
                        : isDisabled
                        ? "#0F0F0F"
                        : "#111111",
                      border: `1px solid ${
                        isSelected
                          ? "#E10600"
                          : isDisabled
                          ? "#1A1A1A"
                          : "#2A2A2A"
                      }`,
                      opacity: isDisabled ? 0.4 : 1,
                    }}
                  >
                    {/* 이모지 */}
                    <span className="text-xl shrink-0">{option.emoji}</span>
                    {/* 텍스트 */}
                    <span
                      className="text-sm leading-relaxed"
                      style={{
                        color: isSelected
                          ? "white"
                          : isDisabled
                          ? "#555"
                          : "#D0D0D0",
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

      {/* 하단 힌트 */}
      <div className="text-center pb-6">
        <p className="text-gray-700 text-xs">선택하면 다음 질문으로 자동 이동돼요</p>
      </div>
    </div>
  );
}
