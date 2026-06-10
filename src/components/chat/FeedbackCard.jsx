import React from "react";

const MOODS = [
  { emoji: "😡", label: "별로예요", reply: "솔직하게 말씀해 주셔서 감사해요. 이 대화 전체를 제가 다시 검토해서 부족했던 부분을 학습하고, 보상도 다시 살펴볼게요. 사람에게 떠넘기지 않고, 제가 더 나아지겠습니다." },
  { emoji: "🙂", label: "괜찮아요", reply: "감사합니다. '괜찮음'을 '좋음'으로 만드는 게 제 일이에요. 오늘 대화에서 아쉬웠던 순간을 스스로 복기해 둘게요." },
  { emoji: "😍", label: "최고예요", reply: "다행이에요! 오늘 도와드린 방식은 저장해 뒀다가, 다음에 오시면 더 빨리 해결해 드릴게요. 좋은 하루 보내세요." },
];

export default function FeedbackCard({ answered, onPick }) {
  return (
    <div className="ml-11 animate-fade-up rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
      <p className="mb-3 text-sm font-bold text-ink">오늘 처리, 어떠셨어요?</p>
      <div className="flex gap-2">
        {MOODS.map((m) => {
          const picked = answered === m.label;
          const disabled = answered != null;
          return (
            <button
              key={m.label}
              disabled={disabled}
              onClick={() => onPick(m)}
              className={`flex min-h-[4.5rem] flex-1 flex-col items-center justify-center gap-1 rounded-xl border-2 py-3 transition-all active:scale-95 ${
                picked
                  ? "border-itda-500 bg-itda-50"
                  : disabled
                  ? "border-slate-100 opacity-40"
                  : "border-slate-200 hover:border-itda-400"
              }`}
            >
              <span className="text-2xl">{m.emoji}</span>
              <span className="text-xs font-semibold text-slate-600">{m.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
