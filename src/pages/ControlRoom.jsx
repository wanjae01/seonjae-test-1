import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiRotateCw } from "react-icons/fi";
import { CONTROL_ROOM_SCRIPT } from "../data/scenarios";
import { PARTY_STYLE } from "../components/partyStyle";

const TICK_MS = 1100;

// AI 관제실 — 한 건의 사고가 고객·사장님·라이더 사이에서
// 사람 개입 없이 흘러가는 과정을 라이브로 재생한다
export default function ControlRoom() {
  const [shown, setShown] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const bottomRef = useRef(null);

  useEffect(() => {
    setShown(0);
    const timer = setInterval(() => {
      setShown((s) => {
        if (s >= CONTROL_ROOM_SCRIPT.length) {
          clearInterval(timer);
          return s;
        }
        return s + 1;
      });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [runKey]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [shown]);

  const finished = shown >= CONTROL_ROOM_SCRIPT.length;
  const progress = Math.round((shown / CONTROL_ROOM_SCRIPT.length) * 100);

  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col">
      <header className="flex items-center gap-3 border-b border-slate-800 bg-ink px-4 py-3 text-white">
        <Link
          to="/"
          aria-label="처음으로"
          className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-slate-400 hover:bg-slate-800"
        >
          <FiArrowLeft />
        </Link>
        <div className="flex-1">
          <p className="text-base font-extrabold">⚡ AI 관제실</p>
          <p className="text-xs text-slate-400">
            사건 #3092 · 음식 누락 — 라이브 리플레이
          </p>
        </div>
        <button
          onClick={() => setRunKey((k) => k + 1)}
          className="flex h-10 items-center gap-1.5 rounded-full bg-slate-800 px-3 text-sm font-bold text-slate-200 hover:bg-slate-700"
        >
          <FiRotateCw /> 다시 재생
        </button>
      </header>

      {/* 3자 헤더 */}
      <div className="grid grid-cols-3 gap-2 border-b border-slate-200 bg-white px-4 py-3">
        {["customer", "owner", "rider"].map((p) => {
          const st = PARTY_STYLE[p];
          return (
            <div
              key={p}
              className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-sm font-bold ${st.soft} ${st.border} ${st.text}`}
            >
              <span>{st.emoji}</span>
              {st.label}
            </div>
          );
        })}
      </div>

      {/* 진행 바 */}
      <div className="h-1.5 w-full bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-itda-500 to-teal-400 transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="flex-1 overflow-y-auto bg-paper px-4 py-5">
        <div className="relative flex flex-col gap-3 pl-1">
          <span className="absolute bottom-2 left-[17px] top-2 w-px bg-slate-200" />
          {CONTROL_ROOM_SCRIPT.slice(0, shown).map((e, i) => {
            const st = PARTY_STYLE[e.party];
            return (
              <div key={i} className="relative flex items-start gap-3 animate-pop-in">
                <span
                  className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base text-white ${st.solid}`}
                >
                  {st.emoji}
                </span>
                <div
                  className={`flex-1 rounded-2xl border bg-white px-4 py-3 shadow-card ${
                    e.kind === "done" ? "border-emerald-300 bg-emerald-50" : "border-slate-200"
                  }`}
                >
                  <p className={`text-xs font-bold ${st.text}`}>{st.label}</p>
                  <p className="text-sm leading-snug text-slate-700">{e.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        {finished && (
          <div className="mt-6 animate-fade-up rounded-3xl bg-ink p-6 text-center text-white">
            <p className="text-sm font-bold text-slate-400">이 사건의 기록</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div>
                <p className="text-2xl font-black text-teal-300">4:32</p>
                <p className="text-xs text-slate-400">총 처리 시간</p>
              </div>
              <div>
                <p className="text-2xl font-black text-teal-300">0명</p>
                <p className="text-xs text-slate-400">사람 개입</p>
              </div>
              <div>
                <p className="text-2xl font-black text-teal-300">3/3</p>
                <p className="text-xs text-slate-400">전원 페널티 없음</p>
              </div>
            </div>
            <Link
              to="/"
              className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-sm font-extrabold text-ink"
            >
              내 문제도 맡겨보기
            </Link>
          </div>
        )}
        <div ref={bottomRef} />
      </main>
    </div>
  );
}
