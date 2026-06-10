// 3자(고객·사장님·라이더) + AI 공통 컬러 토큰.
// Tailwind는 동적 클래스명을 추출하지 못하므로 정적 문자열로 매핑한다.
export const PARTY_STYLE = {
  customer: {
    label: "고객",
    emoji: "🍜",
    dot: "bg-customer",
    text: "text-cyan-700",
    soft: "bg-cyan-50",
    border: "border-cyan-200",
    solid: "bg-customer",
  },
  owner: {
    label: "사장님",
    emoji: "👨‍🍳",
    dot: "bg-owner",
    text: "text-indigo-700",
    soft: "bg-indigo-50",
    border: "border-indigo-200",
    solid: "bg-owner",
  },
  rider: {
    label: "라이더",
    emoji: "🛵",
    dot: "bg-rider",
    text: "text-amber-700",
    soft: "bg-amber-50",
    border: "border-amber-200",
    solid: "bg-rider",
  },
  ai: {
    label: "잇다 AI",
    emoji: "✦",
    dot: "bg-ink",
    text: "text-slate-700",
    soft: "bg-slate-100",
    border: "border-slate-200",
    solid: "bg-ink",
  },
};
