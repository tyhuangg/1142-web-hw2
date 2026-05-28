"use client"
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const statusMessages = [
  "經紀公司綜合評估中...",
  "正在檢查舞台魅力指數...",
  "熱力分析：立即生成你的王牌特質..."
];

export default function Prepare() {
  const router = useRouter();
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statusMessages.length);
    }, 1600);

    const timeout = setTimeout(() => {
      router.push("/result");
    }, 5200);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [router]);

  return (
    <main className="min-h-screen bg-[#05050c] text-white">
      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-4 text-center">
        <div className="mb-12 flex h-40 w-40 items-center justify-center rounded-full border border-[#CCFF00]/20 bg-white/5 shadow-[0_0_40px_rgba(204,255,0,0.12)]">
          <div className="h-24 w-24 rounded-full border-4 border-t-[#FF007F] border-r-[#CCFF00] border-b-transparent border-l-transparent animate-spin" />
        </div>

        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.45em] text-[#CCFF00]/70">SYSTEM DIAGNOSTIC</p>
          <h1 className="text-4xl font-black uppercase tracking-[0.2em] text-white">準備結果資料...</h1>
          <p className="text-base font-mono text-zinc-300 animate-pulse">{statusMessages[statusIndex]}</p>
          <p className="text-sm text-zinc-500">系統即將自動導向結果頁，或手動點擊跳轉。</p>
          <button
            type="button"
            onClick={() => router.push("/result")}
            className="mx-auto mt-4 rounded-[1.5rem] border border-[#FF007F] bg-[#FF007F]/10 px-6 py-3 text-sm font-black uppercase tracking-[0.35em] text-[#FF007F] shadow-[0_0_18px_rgba(255,0,127,0.18)] transition-all duration-300 hover:bg-[#FF007F]/20 hover:shadow-[0_0_25px_#FF007F]"
          >
            查看結果
          </button>
        </div>
      </div>
    </main>
  );
}
