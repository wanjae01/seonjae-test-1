import React, { createContext, useContext, useEffect, useState } from "react";

const CareContext = createContext(null);

export function CareProvider({ children }) {
  const [seniorMode, setSeniorMode] = useState(
    () => localStorage.getItem("itda-senior") === "1"
  );
  const [voiceOutput, setVoiceOutput] = useState(
    () => localStorage.getItem("itda-voice") === "1"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("senior", seniorMode);
    localStorage.setItem("itda-senior", seniorMode ? "1" : "0");
  }, [seniorMode]);

  useEffect(() => {
    localStorage.setItem("itda-voice", voiceOutput ? "1" : "0");
    if (!voiceOutput && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, [voiceOutput]);

  const speak = (text) => {
    if (!voiceOutput || !window.speechSynthesis) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ko-KR";
    utter.rate = seniorMode ? 0.92 : 1.05;
    window.speechSynthesis.speak(utter);
  };

  return (
    <CareContext.Provider
      value={{ seniorMode, setSeniorMode, voiceOutput, setVoiceOutput, speak }}
    >
      {children}
    </CareContext.Provider>
  );
}

export function useCare() {
  return useContext(CareContext);
}
