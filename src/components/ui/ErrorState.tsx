"use client";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-red-400/20 bg-red-500/10 px-6 py-10 text-center shadow-[0_20px_80px_rgba(239,68,68,0.18)]">
      <h2 className="text-2xl font-semibold text-white">Unable to load movies. Please try again.</h2>
      <p className="mt-3 text-sm leading-6 text-slate-300">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-full bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"
      >
        Retry
      </button>
    </div>
  );
}