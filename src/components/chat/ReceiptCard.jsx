import React from "react";
import { FiCheckCircle } from "react-icons/fi";

// 처리 영수증 — "접수되었습니다"가 아니라 "끝났습니다"의 증거
export default function ReceiptCard({ title, lines, note }) {
  return (
    <div className="ml-11 animate-pop-in overflow-hidden rounded-2xl border-2 border-emerald-200 bg-white shadow-card-lg">
      <div className="flex items-center gap-2 bg-emerald-500 px-4 py-3 text-white">
        <FiCheckCircle className="shrink-0 text-lg" />
        <p className="text-base font-extrabold">{title}</p>
      </div>
      <dl className="divide-y divide-dashed divide-slate-200 px-4">
        {lines.map(([k, v], i) => (
          <div key={i} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="shrink-0 text-sm text-slate-500">{k}</dt>
            <dd className="text-right text-sm font-bold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {note && (
        <p className="border-t border-slate-100 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-800">
          {note}
        </p>
      )}
    </div>
  );
}
