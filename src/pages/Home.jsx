import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiType, FiVolume2, FiVolumeX } from "react-icons/fi";
import { PERSONAS } from "../data/scenarios";
import { useCare } from "../context/CareContext";

const PERSONA_CARD = {
  customer: {
    accent: "from-cyan-500 to-teal-400",
    desc: "환불·누락·지연 — 묻기 전에 끝내드려요",
  },
  owner: {
    accent: "from-indigo-500 to-violet-400",
    desc: "리뷰·정산·취소 — 장사에만 집중하세요",
  },
  rider: {
    accent: "from-amber-500 to-orange-400",
    desc: "사고·배차·정산 — 길 위에서 누르지 말고 말하세요",
  },
};

const PRINCIPLES = [
  ["📞", "전화 대기 0분", "ARS도, 상담 연결음도 없습니다. 접속하는 순간이 곧 상담 시작입니다."],
  ["🔮", "묻기 전에 해결", "AI가 주문·운영 데이터를 먼저 보고, 당신이 올 이유를 예측해 꺼내놓습니다."],
  ["👆", "타자 없이 해결", "문의의 90%는 큰 버튼 몇 번의 탭으로 끝납니다. 글이 어려우면 말로 하세요."],
  ["🤝", "3자 동시 중재", "고객·사장님·라이더의 일은 연결되어 있으니까. 하나의 AI가 셋을 동시에 응대합니다."],
  ["⚡", "접수가 아니라 처리", "“검토 후 연락드리겠습니다”를 금지어로 정했습니다. 환불은 대화가 끝나기 전에 입금됩니다."],
  ["🧾", "처리 영수증", "모든 해결은 영수증으로 증명합니다. 처리 시간, 금액, 그리고 ‘사람 개입 0명’까지."],
];

export default function Home() {
  const { seniorMode, setSeniorMode, voiceOutput, setVoiceOutput } = useCare();

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-2xl px-5 pb-16">
        {/* 상단 바 */}
        <header className="flex items-center justify-between py-5">
          <p className="text-xl font-black tracking-tight">
            잇<span className="text-itda-500">:</span>다
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setVoiceOutput(!voiceOutput)}
              className={`flex h-11 items-center gap-1.5 rounded-full border-2 px-3 text-sm font-bold transition-colors ${
                voiceOutput
                  ? "border-itda-500 bg-itda-50 text-itda-700"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              {voiceOutput ? <FiVolume2 /> : <FiVolumeX />} 소리로 듣기
            </button>
            <button
              onClick={() => setSeniorMode(!seniorMode)}
              className={`flex h-11 items-center gap-1.5 rounded-full border-2 px-3 text-sm font-bold transition-colors ${
                seniorMode
                  ? "border-itda-500 bg-itda-50 text-itda-700"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              <FiType /> 큰 글씨
            </button>
          </div>
        </header>

        {/* 히어로 */}
        <section className="pb-8 pt-6 text-center">
          <p className="mb-3 inline-block rounded-full bg-itda-100 px-4 py-1.5 text-sm font-bold text-itda-700">
            사람 없는 고객센터 · CS as a Service
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight">
            전화하지 마세요.
            <br />
            <span className="bg-gradient-to-r from-itda-500 to-teal-400 bg-clip-text text-transparent">
              이미 해결되고 있으니까요.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate-500">
            잇다는 배달 플랫폼의 고객·사장님·라이더를 하나의 AI로 잇는
            고객센터입니다. 메뉴도, 상담원 연결도, 기다림도 없습니다.
          </p>
        </section>

        {/* 페르소나 선택 — 첫 화면의 유일한 질문 */}
        <section aria-label="채널 선택">
          <p className="mb-3 text-center text-sm font-bold text-slate-400">
            어떤 분이신가요? 그것만 알려주세요.
          </p>
          <div className="flex flex-col gap-3">
            {Object.values(PERSONAS).map((p) => {
              const c = PERSONA_CARD[p.id];
              return (
                <Link
                  key={p.id}
                  to={`/care/${p.id}`}
                  className="group flex items-center gap-4 rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-itda-400 hover:shadow-card-lg active:scale-[0.99]"
                >
                  <span
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-3xl ${c.accent}`}
                  >
                    {p.emoji}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-extrabold">{p.title}</span>
                    <span className="block text-sm leading-snug text-slate-500">
                      {c.desc}
                    </span>
                  </span>
                  <FiArrowRight className="shrink-0 text-xl text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-itda-500" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* 관제실 데모 + 업무 지도 */}
        <section className="mt-6 flex flex-col gap-3">
          <Link
            to="/map"
            className="flex items-center justify-between rounded-3xl border-2 border-itda-200 bg-itda-50 p-5 shadow-card transition-transform hover:-translate-y-0.5"
          >
            <span>
              <span className="block text-base font-extrabold text-itda-900">
                🗺️ 업무 재편 지도
              </span>
              <span className="block text-sm text-itda-700">
                배달 CS 업무 49종 전수 분석 — 구닥다리 워크플로우 vs 잇다
              </span>
            </span>
            <FiArrowRight className="shrink-0 text-xl text-itda-500" />
          </Link>
          <Link
            to="/relay"
            className="flex items-center justify-between rounded-3xl bg-ink p-5 text-white shadow-card-lg transition-transform hover:-translate-y-0.5"
          >
            <span>
              <span className="block text-base font-extrabold">
                ⚡ AI 관제실 라이브 보기
              </span>
              <span className="block text-sm text-slate-300">
                “음식 누락” 한 건이 3자 사이에서 4분 32초 만에 끝나는 과정
              </span>
            </span>
            <FiArrowRight className="shrink-0 text-xl" />
          </Link>
        </section>

        {/* 역발상 원칙 */}
        <section className="mt-12">
          <h2 className="mb-5 text-center text-2xl font-black tracking-tight">
            우리가 버린 고객센터의 상식 6가지
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PRINCIPLES.map(([emoji, title, desc]) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card"
              >
                <p className="text-base font-extrabold">
                  <span className="mr-1.5">{emoji}</span>
                  {title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-14 text-center text-xs text-slate-400">
          잇다(ITDA) — 잇츠(Eats)의 세 사람을 잇다 · AI as a Service 데모
        </footer>
      </div>
    </div>
  );
}
