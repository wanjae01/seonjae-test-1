import React from "react";

export default function ChatBubble({ from, text }) {
  if (from === "user") {
    return (
      <div className="flex justify-end animate-fade-up">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-3 text-base leading-relaxed text-white">
          {text}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-end gap-2 animate-fade-up">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm text-white">
        ✦
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-base leading-relaxed text-ink shadow-card">
        {text}
      </div>
    </div>
  );
}
