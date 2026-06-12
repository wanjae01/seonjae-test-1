import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiChevronDown } from "react-icons/fi";
import { GRADES, OPERATIONS, opsStats } from "../data/operations";

const FREQ_LABEL = { 3: "최다 빈출", 2: "빈출", 1: "간헐" };
const FREQ_BADGE = {
  3: "bg-rose-100 text-rose-700",
  2: "bg-orange-100 text-orange-700",
  1: "bg-slate-100 text-slate-500",
};

function TaskCard({ task }) {
  const [open, setOpen] = useState(false);
  const grade = GRADES[task.grade];
  return (
    <button
      onClick={() => setOpen(!open)}
      className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-card transition-all hover:border-itda-400"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
            <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${grade.badge}`}>
              {grade.emoji} {grade.label}
            </span>
            <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${FREQ_BADGE[task.freq]}`}>
              {FREQ_LABEL[task.freq]}
            </span>
          </div>
          <p className="text-base font-extrabold leading-snug">{task.name}</p>
        </div>
        <FiChevronDown
          className={`mt-1 shrink-0 text-lg text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </div>
      {open && (
        <div className="mt-3 space-y-2 animate-fade-in">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs font-bold text-slate-400">📞 구닥다리 워크플로우</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-500 line-through decoration-slate-300">
              {task.old}
            </p>
          </div>
          <div className="rounded-xl bg-itda-50 p-3">
            <p className="text-xs font-bold text-itda-700">✦ 잇다 재편</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{task.neo}</p>
          </div>
        </div>
      )}
    </button>
  );
}

export default function OpsMap() {
  const [party, setParty] = useState("customer");
  const stats = opsStats();
  const data = OPERATIONS[party];

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-2xl px-5 pb-16">
        <header className="flex items-center gap-3 py-4">
          <Link
            to="/"
            aria-label="처음으로"
            className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-slate-500 hover:bg-slate-100"
          >
            <FiArrowLeft />
          </Link>
          <div>
            <p className="text-lg font-black">업무 재편 지도</p>
            <p className="text-xs text-slate-400">
              배달 CS 업무 {stats.total}종 전수 분석 — 기존 워크플로우 vs 잇다
            </p>
          </div>
        </header>

        {/* 4패턴 요약 */}
        <section className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {Object.entries(GRADES).map(([key, g]) => (
            <div key={key} className="rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-card">
              <p className="text-xl">{g.emoji}</p>
              <p className="text-sm font-extrabold">{g.label}</p>
              <p className="text-lg font-black text-itda-600">{stats.byGrade[key]}<span className="text-xs font-bold text-slate-400"> 업무</span></p>
            </div>
          ))}
        </section>
        <p className="mt-2 text-center text-xs leading-relaxed text-slate-400">
          모든 CS 업무는 이 4가지 AI 패턴으로 수렴합니다 — 자세한 분석은{" "}
          <span className="font-bold">docs/CS-OPERATIONS.md</span>
        </p>

        {/* 파트 탭 */}
        <div className="sticky top-0 z-10 -mx-5 mt-4 bg-paper/95 px-5 py-3 backdrop-blur">
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(OPERATIONS).map(([id, p]) => {
              const active = party === id;
              return (
                <button
                  key={id}
                  onClick={() => setParty(id)}
                  className={`flex min-h-[3rem] items-center justify-center gap-1.5 rounded-2xl border-2 text-sm font-extrabold transition-colors ${
                    active
                      ? "border-itda-500 bg-itda-50 text-itda-700"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  {p.emoji} {p.title}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-3 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-medium leading-relaxed text-slate-500">
          {data.oldChannel}
        </p>

        {data.categories.map((cat) => (
          <section key={cat.name} className="mt-6">
            <h2 className="mb-2.5 text-base font-black text-slate-700">
              {cat.name}
              <span className="ml-2 text-xs font-bold text-slate-400">
                {cat.tasks.length}개 업무
              </span>
            </h2>
            <div className="flex flex-col gap-2.5">
              {cat.tasks.map((t) => (
                <TaskCard key={t.name} task={t} />
              ))}
            </div>
          </section>
        ))}

        <Link
          to={`/care/${party}`}
          className="mt-8 flex items-center justify-between rounded-3xl bg-ink p-5 text-white shadow-card-lg"
        >
          <span className="text-base font-extrabold">
            {data.emoji} {data.title} 채널에서 직접 겪어보기
          </span>
          <FiArrowRight className="shrink-0 text-xl" />
        </Link>
      </div>
    </div>
  );
}
