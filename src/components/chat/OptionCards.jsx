import React from "react";
import { FiChevronRight } from "react-icons/fi";

// 타자 없는 해결의 핵심 — 크고, 누르기 쉽고, 한 줄에 하나씩
export default function OptionCards({ options, answered, onPick }) {
  return (
    <div className="ml-11 flex flex-col gap-2.5 animate-fade-up">
      {options.map((opt, i) => {
        const picked = answered === opt.label;
        const disabled = answered != null;
        return (
          <button
            key={i}
            disabled={disabled}
            onClick={() => onPick(opt)}
            className={`flex min-h-[3.5rem] items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-left text-base font-semibold leading-snug transition-all active:scale-[0.98] ${
              picked
                ? "border-itda-500 bg-itda-50 text-itda-700"
                : disabled
                ? "border-slate-100 bg-slate-50 text-slate-300"
                : "border-slate-200 bg-white text-ink shadow-card hover:border-itda-400 hover:shadow-card-lg"
            }`}
          >
            <span>{opt.label}</span>
            {!disabled && <FiChevronRight className="shrink-0 text-slate-400" />}
          </button>
        );
      })}
    </div>
  );
}
