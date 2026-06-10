/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // 잇다 브랜드 — 쿠팡이츠 계열의 시안/틸을 베이스로 한 3자 컬러 시스템
        itda: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          900: "#164e63",
        },
        customer: "#06b6d4", // 주문 고객 — 시안
        owner: "#6366f1", // 음식점 사장님 — 인디고
        rider: "#f59e0b", // 배달 라이더 — 앰버
        ink: "#0f172a",
        paper: "#f8fafc",
      },
      fontFamily: {
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Roboto",
          "Helvetica Neue",
          "Segoe UI",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "Malgun Gothic",
          "sans-serif",
        ],
      },
      animation: {
        "fade-up": "fadeUp 0.45s ease-out both",
        "fade-in": "fadeIn 0.4s ease-out both",
        "pop-in": "popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "dot-bounce": "dotBounce 1.2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        popIn: {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        dotBounce: {
          "0%, 60%, 100%": { transform: "translateY(0)" },
          "30%": { transform: "translateY(-5px)" },
        },
      },
      boxShadow: {
        card: "0 4px 24px rgba(15, 23, 42, 0.08)",
        "card-lg": "0 12px 40px rgba(15, 23, 42, 0.14)",
      },
    },
  },
  plugins: [],
};
