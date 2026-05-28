"use client"

type ActionButtonProps = {
  text: string;
  onClick: () => void;
  className?: string;
};

export default function ActionButton({ text, onClick, className = "" }: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "inline-flex items-center justify-center rounded-[1.25rem] border-2 border-[#FF007F] bg-[#FF007F] px-8 py-4 text-sm font-black uppercase tracking-[0.35em] text-white shadow-[0_0_20px_rgba(255,0,127,0.6)] transition-all duration-300 hover:shadow-[0_0_25px_#CCFF00] hover:-translate-y-0.5 " +
        className
      }
    >
      {text}
    </button>
  );
}
