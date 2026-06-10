import React, { useEffect, useState } from "react";
import { FiCheck, FiLoader } from "react-icons/fi";

export const ACTION_STEP_MS = 950;

// "검토 후 연락드리겠습니다" 대신 — AI가 지금 일하는 모습을 그대로 보여준다
export default function ActionCard({ title, steps }) {
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (done >= steps.length) return;
    const t = setTimeout(() => setDone((d) => d + 1), ACTION_STEP_MS);
    return () => clearTimeout(t);
  }, [done, steps.length]);

  const finished = done >= steps.length;

  return (
    <div className="ml-11 animate-fade-up rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full text-xs text-white ${
            finished ? "bg-emerald-500" : "bg-itda-500"
          }`}
        >
          {finished ? <FiCheck /> : <FiLoader className="animate-spin" />}
        </span>
        <p className="text-sm font-bold text-ink">
          {title}
          {finished && " — 완료"}
        </p>
      </div>
      <ul className="flex flex-col gap-2">
        {steps.map((s, i) => (
          <li
            key={i}
            className={`flex items-start gap-2 text-sm leading-snug transition-opacity duration-300 ${
              i < done ? "text-slate-600" : i === done ? "text-slate-400 animate-pulse-soft" : "text-slate-300"
            }`}
          >
            <span className="mt-0.5 shrink-0">
              {i < done ? (
                <FiCheck className="text-emerald-500" />
              ) : (
                <span className="block h-3.5 w-3.5 rounded-full border-2 border-slate-200" />
              )}
            </span>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
