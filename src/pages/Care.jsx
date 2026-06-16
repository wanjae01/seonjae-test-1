import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiMic, FiSend, FiType, FiVolume2, FiVolumeX } from "react-icons/fi";
import { PERSONAS, fallbackFlow } from "../data/scenarios";
import { useCare } from "../context/CareContext";
import ChatBubble from "../components/chat/ChatBubble";
import TypingDots from "../components/chat/TypingDots";
import OptionCards from "../components/chat/OptionCards";
import ActionCard, { ACTION_STEP_MS } from "../components/chat/ActionCard";
import RelayCard, { RELAY_STEP_MS } from "../components/chat/RelayCard";
import ReceiptCard from "../components/chat/ReceiptCard";
import FeedbackCard from "../components/chat/FeedbackCard";

let nextId = 1;
const uid = () => nextId++;

export default function Care() {
  const { personaId } = useParams();
  const navigate = useNavigate();
  const persona = PERSONAS[personaId];

  const { seniorMode, setSeniorMode, voiceOutput, setVoiceOutput, speak } = useCare();
  const [items, setItems] = useState([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);

  const aliveRef = useRef(true);
  const startedRef = useRef(false);
  const speakRef = useRef(speak);
  speakRef.current = speak;
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const sleep = (ms) =>
    new Promise((resolve) => setTimeout(() => aliveRef.current && resolve(), ms));

  const push = (item) => {
    if (!aliveRef.current) return;
    setItems((prev) => [...prev, { id: uid(), ...item }]);
  };

  // 시나리오 플로우를 순서대로 실행하는 엔진
  const run = async (steps) => {
    for (const step of steps) {
      if (!aliveRef.current) return;
      if (step.ai) {
        setTyping(true);
        await sleep(500 + Math.min(step.ai.length * 13, 1400));
        setTyping(false);
        push({ kind: "ai", text: step.ai });
        speakRef.current(step.ai);
        await sleep(350);
      } else if (step.ask) {
        push({ kind: "ask", options: step.ask, answered: null });
        return; // 사용자의 탭을 기다린다
      } else if (step.action) {
        push({ kind: "action", ...step.action });
        await sleep(step.action.steps.length * ACTION_STEP_MS + 600);
      } else if (step.relay) {
        push({ kind: "relay", ...step.relay });
        await sleep(step.relay.events.length * RELAY_STEP_MS + 500);
      } else if (step.receipt) {
        push({ kind: "receipt", ...step.receipt });
        if (step.receipt.note) speakRef.current(step.receipt.note);
        await sleep(800);
      } else if (step.feedback) {
        push({ kind: "feedback", answered: null });
        return;
      }
    }
  };

  // 첫 인사 — 유저가 묻기 전에 AI가 먼저 문제를 꺼내놓는다
  useEffect(() => {
    aliveRef.current = true;
    if (persona && !startedRef.current) {
      startedRef.current = true;
      (async () => {
        push({ kind: "context", card: persona.contextCard });
        setTyping(true);
        await sleep(900);
        setTyping(false);
        push({ kind: "ai", text: persona.greeting });
        speakRef.current(persona.greeting);
        await sleep(400);
        push({
          kind: "ask",
          answered: null,
          options: [
            ...persona.predicted.map((sid) => ({
              label: persona.scenarios[sid].label,
              scenarioId: sid,
            })),
            { label: "다른 일이에요 — 제가 직접 말할게요", freeform: true },
          ],
        });
      })();
    }
    return () => {
      aliveRef.current = false;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [persona]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [items, typing]);

  if (!persona) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-8">
        <p className="text-lg font-bold">존재하지 않는 채널이에요.</p>
        <Link to="/" className="rounded-xl bg-ink px-5 py-3 font-bold text-white">
          처음으로
        </Link>
      </div>
    );
  }

  const markAnswered = (itemId, label) =>
    setItems((prev) =>
      prev.map((it) => (it.id === itemId ? { ...it, answered: label } : it))
    );

  const onPickOption = async (itemId, opt) => {
    markAnswered(itemId, opt.label);
    push({ kind: "user", text: opt.label });
    if (opt.freeform) {
      setTyping(true);
      await sleep(700);
      setTyping(false);
      push({
        kind: "ai",
        text: "네, 편하게 말씀해 주세요. 아래에 글로 적으셔도 되고, 마이크 버튼을 누르고 말로 하셔도 돼요. 격식은 필요 없어요 — “떡볶이 안 왔어” 정도면 충분합니다. 아니면 이런 일로 오셨을 수도 있겠네요:",
      });
      push({
        kind: "ask",
        answered: null,
        options: persona.others.map((sid) => ({
          label: persona.scenarios[sid].label,
          scenarioId: sid,
        })),
      });
      inputRef.current?.focus();
      return;
    }
    await sleep(250);
    if (opt.scenarioId) {
      run(persona.scenarios[opt.scenarioId].flow);
    } else if (opt.branch) {
      run(opt.branch);
    }
  };

  const onFeedback = async (itemId, mood) => {
    markAnswered(itemId, mood.label);
    setTyping(true);
    await sleep(700);
    setTyping(false);
    push({ kind: "ai", text: mood.reply });
    speakRef.current(mood.reply);
    await sleep(300);
    push({ kind: "end" });
  };

  const submitText = (raw) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setInput("");
    push({ kind: "user", text });
    const lower = text.toLowerCase();
    const hit = persona.keywords.find((k) =>
      k.words.some((w) => lower.includes(w))
    );
    if (hit) {
      run(persona.scenarios[hit.id].flow);
    } else {
      run(fallbackFlow(persona.short));
    }
  };

  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      push({
        kind: "ai",
        text: "이 브라우저는 음성 입력을 지원하지 않네요. 대신 아래에 글로 적어주시면 똑같이 처리해 드릴게요.",
      });
      return;
    }
    const rec = new SR();
    rec.lang = "ko-KR";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      submitText(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    setListening(true);
    rec.start();
  };

  const restart = () => {
    setItems([]);
    setTyping(false);
    startedRef.current = false;
    aliveRef.current = true;
    // startedRef를 풀고 같은 페르소나로 처음부터 다시
    navigate(0);
  };

  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col">
      {/* 상단 바 */}
      <header className="flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur">
        <Link
          to="/"
          aria-label="처음으로"
          className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-slate-500 hover:bg-slate-100"
        >
          <FiArrowLeft />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-extrabold">
            {persona.emoji} {persona.title} 채널
          </p>
          <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
            <span className="h-2 w-2 animate-pulse-soft rounded-full bg-emerald-500" />
            잇다 AI 응대 중 — 대기 0분 · 24시간
          </p>
        </div>
        <button
          onClick={() => setVoiceOutput(!voiceOutput)}
          aria-label="소리로 듣기"
          title="AI의 답변을 소리로 들려드려요"
          className={`flex h-10 w-10 items-center justify-center rounded-full text-lg ${
            voiceOutput ? "bg-itda-100 text-itda-700" : "text-slate-400 hover:bg-slate-100"
          }`}
        >
          {voiceOutput ? <FiVolume2 /> : <FiVolumeX />}
        </button>
        <button
          onClick={() => setSeniorMode(!seniorMode)}
          aria-label="큰 글씨 모드"
          title="글씨와 버튼이 전부 커져요"
          className={`flex h-10 items-center gap-1 rounded-full px-3 text-sm font-bold ${
            seniorMode ? "bg-itda-100 text-itda-700" : "text-slate-400 hover:bg-slate-100"
          }`}
        >
          <FiType /> 크게
        </button>
      </header>

      {/* 대화 영역 */}
      <main className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
        {items.map((it) => {
          switch (it.kind) {
            case "context":
              return (
                <div
                  key={it.id}
                  className="mx-auto max-w-sm animate-fade-in rounded-2xl border border-dashed border-slate-300 bg-white/70 px-4 py-3 text-center"
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    {it.card.title}
                  </p>
                  {it.card.lines.map((l, i) => (
                    <p key={i} className="mt-1 text-sm font-medium text-slate-600">
                      {l}
                    </p>
                  ))}
                </div>
              );
            case "ai":
              return <ChatBubble key={it.id} from="ai" text={it.text} />;
            case "user":
              return <ChatBubble key={it.id} from="user" text={it.text} />;
            case "ask":
              return (
                <OptionCards
                  key={it.id}
                  options={it.options}
                  answered={it.answered}
                  onPick={(opt) => onPickOption(it.id, opt)}
                />
              );
            case "action":
              return <ActionCard key={it.id} title={it.title} steps={it.steps} />;
            case "relay":
              return <RelayCard key={it.id} title={it.title} events={it.events} />;
            case "receipt":
              return (
                <ReceiptCard key={it.id} title={it.title} lines={it.lines} note={it.note} />
              );
            case "feedback":
              return (
                <FeedbackCard
                  key={it.id}
                  answered={it.answered}
                  onPick={(mood) => onFeedback(it.id, mood)}
                />
              );
            case "end":
              return (
                <div key={it.id} className="ml-11 flex flex-wrap gap-2.5 animate-fade-up">
                  <button
                    onClick={restart}
                    className="rounded-2xl border-2 border-slate-200 bg-white px-5 py-3.5 text-base font-bold text-ink shadow-card hover:border-itda-400"
                  >
                    새로운 문의 시작
                  </button>
                  <Link
                    to="/"
                    className="rounded-2xl bg-ink px-5 py-3.5 text-base font-bold text-white shadow-card"
                  >
                    처음 화면으로
                  </Link>
                </div>
              );
            default:
              return null;
          }
        })}
        {typing && <TypingDots />}
        <div ref={bottomRef} />
      </main>

      {/* 입력 바 — 타자는 최후의 수단, 음성이 우선 */}
      <footer className="border-t border-slate-200 bg-white px-4 py-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitText();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={startVoice}
            aria-label="말로 하기"
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl transition-all ${
              listening
                ? "animate-pulse-soft bg-red-500 text-white"
                : "bg-itda-500 text-white hover:bg-itda-600"
            }`}
          >
            <FiMic />
          </button>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={listening ? "듣고 있어요…" : "말하듯 편하게 적어주세요"}
            className="h-12 min-w-0 flex-1 rounded-full border-2 border-slate-200 bg-paper px-4 text-base outline-none transition-colors focus:border-itda-400"
          />
          <button
            type="submit"
            aria-label="보내기"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-xl text-white disabled:opacity-30"
            disabled={!input.trim()}
          >
            <FiSend />
          </button>
        </form>
      </footer>
    </div>
  );
}
