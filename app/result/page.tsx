"use client"
import { useMemo } from "react";
import { usePsyStore } from "@/store/store";
import { useRouter } from "next/navigation";

export default function Result() {
  const router = useRouter();
  const psyData = usePsyStore((state) => state.psyData);
  const resetQuiz = usePsyStore((state) => state.resetQuiz);

  const traitCounts = useMemo(() => {
    const counts = { Vocal: 0, Dance: 0, Rap: 0, Leadership: 0 };
    psyData.answers.forEach((type: string) => {
      if (type === "V") counts.Vocal += 1;
      if (type === "D") counts.Dance += 1;
      if (type === "R") counts.Rap += 1;
      if (type === "L") counts.Leadership += 1;
    });
    return counts;
  }, [psyData.answers]);

  const totalAnswers = Math.max(psyData.answers.length, 6);
  const topTrait = Object.entries(traitCounts).sort((a, b) => b[1] - a[1])[0];
  const headlineMap: Record<string, string> = {
    Vocal: "天生的鏡頭捕捉者",
    Dance: "舞台爆發舞力者",
    Rap: "叛逆節奏主宰",
    Leadership: "全場凝聚核心"
  };
  const headline = headlineMap[topTrait[0]] || "偶像未來之星";

  const barStyles: Record<string, string> = {
    Vocal: "from-[#FF007F] to-[#FF007F]/60",
    Dance: "from-[#CCFF00] to-[#CCFF00]/60",
    Rap: "from-[#FF007F] to-[#CCFF00]",
    Leadership: "from-[#CCFF00] to-[#FF007F]"
  };

  function handleReset() {
    resetQuiz();
    router.push("/");
  }

  return (
    <main className="min-h-screen bg-[#05050c] text-white px-4 py-12">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-12">
        <section className="md:col-span-5 space-y-6">
          <div className="rounded-[2rem] border border-white/[0.08] bg-white/[0.04] p-6 backdrop-blur-xl shadow-[0_0_80px_rgba(0,0,0,0.22)]">
            <div className="mb-6 text-sm uppercase tracking-[0.35em] text-[#CCFF00]/80">和你類似定位的 K-pop idol</div>
            <div className="overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.06]">
              <img src={topTrait[0] === 'Vocal' ? '/idols/ahyeon.jpeg' : topTrait[0] === 'Dance' ? '/idols/yeji.jpg' : topTrait[0] === 'Rap' ? '/idols/giselle.jpg' : '/idols/yujin.jpg'} alt={topTrait[0] === 'Vocal' ? 'BABYMONSTER Ahyeon' : topTrait[0] === 'Dance' ? 'ITZY Yeji' : topTrait[0] === 'Rap' ? 'aespa Giselle' : 'IVE Yujin'} className="h-64 w-full object-cover sm:h-72" />
              <div className="p-4 text-left">
                <p className="text-sm uppercase tracking-[0.35em] text-[#CCFF00]/80">{topTrait[0] === 'Vocal' ? 'Vocal' : topTrait[0] === 'Dance' ? 'Dance' : topTrait[0] === 'Rap' ? 'Rap' : 'Leadership'}</p>
                <p className="mt-2 text-2xl font-black text-white">
                  {topTrait[0] === 'Vocal' ? 'BABYMONSTER - Ahyeon' : topTrait[0] === 'Dance' ? 'ITZY - Yeji' : topTrait[0] === 'Rap' ? 'aespa - Giselle' : 'IVE - Yujin'}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="md:col-span-7 space-y-6">
          <div className="rounded-[2rem] border border-white/[0.08] bg-white/[0.04] p-8 backdrop-blur-xl shadow-[0_0_80px_rgba(0,0,0,0.22)]">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.35em] text-[#CCFF00]/80">FINAL ANALYTICS</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-black tracking-[0.12em] text-white">你的 K-pop 王牌特質</h2>
              <p className="mt-4 text-sm text-zinc-400 leading-7">
                根據你選擇的回答，呈現你的核心特質分布，讓你看見自己最強的舞台角色。
              </p>
            </div>

            <div className="space-y-6">
              {Object.entries(traitCounts).map(([trait, count]) => {
                const ratio = Math.round((count / totalAnswers) * 100);
                return (
                  <div key={trait} className="space-y-3">
                    <div className="flex items-center justify-between text-sm uppercase tracking-[0.25em] text-zinc-400">
                      <span>{trait}</span>
                      <span>{ratio}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${barStyles[trait]}`}
                        style={{ width: `${ratio}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto rounded-[1.5rem] border border-[#CCFF00]/40 bg-[#CCFF00]/10 px-6 py-4 text-sm font-black uppercase tracking-[0.35em] text-[#CCFF00] shadow-[0_0_20px_rgba(204,255,0,0.18)] transition-all duration-300 hover:bg-[#CCFF00]/20 hover:shadow-[0_0_25px_#CCFF00]"
              >
                RE-TRAIN
              </button>
              <button
                type="button"
                onClick={() => router.push("/question")}
                className="w-full sm:w-auto rounded-[1.5rem] border border-[#FF007F]/40 bg-[#FF007F]/10 px-6 py-4 text-sm font-black uppercase tracking-[0.35em] text-[#FF007F] shadow-[0_0_20px_rgba(255,0,127,0.18)] transition-all duration-300 hover:bg-[#FF007F]/20 hover:shadow-[0_0_25px_#FF007F]"
              >
                TRY AGAIN
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
