"use client";

import { RESULTS_PER_PAGE } from "@/constants/api";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalResults: number;
  onPrevious: () => void;
  onNext: () => void;
}

export function Pagination({
  currentPage,
  totalPages,
  totalResults,
  onPrevious,
  onNext,
}: PaginationProps) {
  if (totalResults <= 0) {
    return null;
  }

  const fromCount = (currentPage - 1) * RESULTS_PER_PAGE + 1;
  const toCount = Math.min(currentPage * RESULTS_PER_PAGE, totalResults);

  return (
    <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-slate-900/70 px-4 py-4 shadow-[0_20px_80px_rgba(15,23,42,0.35)] sm:flex-row sm:justify-between sm:px-6">
      <p className="text-sm text-slate-300">
        Showing {fromCount}-{toCount} of {totalResults} movies
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onPrevious}
          disabled={currentPage <= 1}
          className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:border-blue-400/50 hover:bg-blue-500/15 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span className="text-sm font-medium text-slate-300">
          Page {currentPage} of {totalPages}
        </span>
        <button
          type="button"
          onClick={onNext}
          disabled={currentPage >= totalPages}
          className="rounded-full border border-blue-400/20 bg-blue-500/15 px-5 py-2.5 text-sm font-medium text-blue-100 transition hover:border-blue-400/50 hover:bg-blue-500/25 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}