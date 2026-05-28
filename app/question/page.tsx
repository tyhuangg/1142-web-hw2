"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePsyStore } from "../../store/store";

export default function Question() {
  const router = useRouter();
  const [questionIndex, setQuestionIndex] = useState(0);
  const psyData = usePsyStore((state) => state.psyData);
  const setPsyScore = usePsyStore((state) => state.setScore);
  const addAnswer = usePsyStore((state) => state.addAnswer);

  const currentQuestion = psyData.quizData[questionIndex];
  const progress = Math.round(((questionIndex + 1) / psyData.quizData.length) * 100);

  function nextQuestion(optionIndex: number) {
    const option = currentQuestion.options[optionIndex];
    setPsyScore(psyData.score + option.value);
    addAnswer(option.type);

    if (questionIndex !== psyData.quizData.length - 1) {
      setQuestionIndex(questionIndex + 1);
    } else {
      router.push("/prepare");
    }
  }

  return (
    <main className="min-h-screen bg-[#05050c] text-white">
      <div className="max-w-2xl mx-auto w-full pt-12 px-4 pb-12">
        <div className="mb-6 text-sm uppercase tracking-[0.45em] text-[#CCFF00]">
          STAGE {String(questionIndex + 1).padStart(2, '0')}/06
        </div>

        <div className="rounded-[2rem] border border-white/[0.08] bg-white/[0.04] p-8 backdrop-blur-xl shadow-[0_0_80px_rgba(0,0,0,0.22)]">
          <div className="mb-8 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FF007F] to-[#CCFF00] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mb-10 text-xl font-bold leading-relaxed text-white md:text-2xl">
            {currentQuestion.title}
          </div>

          <div className="grid gap-4">
            {currentQuestion.options.map((option: any, index: number) => (
              <button
                key={index}
                type="button"
                onClick={() => nextQuestion(index)}
                className="group w-full rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 text-left text-zinc-300 transition-all duration-300 hover:border-[#CCFF00] hover:bg-white/[0.06] hover:text-white"
              >
                <p className="text-base leading-7">{option.text}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
