import React, { useEffect, useState } from "react";
import { PARTY_STYLE } from "../partyStyle";

export const RELAY_STEP_MS = 850;

// 3자 릴레이 — 하나의 문제를 고객·사장님·라이더 채널에서 AI가 동시에 중재하는 장면
export default function RelayCard({ title, events }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= events.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), RELAY_STEP_MS);
    return () => clearTimeout(t);
  }, [shown, events.length]);

  return (
    <div className="ml-11 animate-fade-up rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-4 shadow-card">
      <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-400">
        ⚡ {title}
      </p>
      <div className="relative flex flex-col gap-3 pl-1">
        <span className="absolute bottom-1 left-[13px] top-1 w-px bg-slate-200" />
        {events.slice(0, shown).map((e, i) => {
          const st = PARTY_STYLE[e.party];
          return (
            <div key={i} className="relative flex items-start gap-3 animate-pop-in">
              <span
                className={`z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs text-white ${st.solid}`}
              >
                {st.emoji}
              </span>
              <div>
                <span className={`text-xs font-bold ${st.text}`}>{st.label}</span>
                <p className="text-sm leading-snug text-slate-700">{e.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
