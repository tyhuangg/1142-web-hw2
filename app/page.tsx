"use client"
import { useRouter } from "next/navigation";
import ActionButton from "@/component/ActionButton";

export default function Home() {
  const router = useRouter();

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-[#05050c] text-white"
      style={{ backgroundImage: "url('/hero-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="pointer-events-none absolute -left-16 top-16 h-96 w-96 rounded-full bg-[#FF007F]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-16 bottom-16 h-96 w-96 rounded-full bg-[#CCFF00]/10 blur-[120px]" />
      <div className="absolute inset-0 bg-[#05050c]/80" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div className="max-w-3xl">
          <h1 className="bg-gradient-to-r from-[#FF007F] via-white to-[#CCFF00] bg-clip-text text-5xl font-black uppercase tracking-[0.25em] text-transparent md:text-7xl animate-pulse leading-tight">
            READY, SET, DEBUT!
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg tracking-[0.11em] text-zinc-400 font-light leading-relaxed">
            舞台 C 位爭奪戰：測出你的 K-pop 王牌特質。
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <ActionButton text="ENTER STAGE" onClick={() => router.push("/question")} />
        </div>
      </div>
    </main>
  );
}
