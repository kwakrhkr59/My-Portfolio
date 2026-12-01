// 카테고리 구분용 장식 그라데이션. 브랜드 색(primary/accent)과 독립적으로 유지합니다.
// Tailwind가 클래스를 찾을 수 있도록 전체 클래스명을 문자열 그대로 둡니다.
// (tailwind.config.js 의 content 에 src/lib 가 포함되어 있습니다.)

export const GRADIENT = {
  violet: "from-purple-500 to-pink-500",
  blue: "from-blue-500 to-cyan-500",
  green: "from-green-500 to-teal-500",
  orange: "from-orange-500 to-red-500",
  indigo: "from-indigo-500 to-purple-500",
  pink: "from-pink-500 to-rose-500",
  neutral: "from-neutral-500 to-neutral-600",
} as const;

/** 카드 헤더에 돌아가며 쓰는 그라데이션 */
export const CARD_GRADIENTS = [
  GRADIENT.violet,
  GRADIENT.blue,
  GRADIENT.green,
  GRADIENT.orange,
  GRADIENT.indigo,
  GRADIENT.pink,
] as const;

/** id 첫 글자로 그라데이션을 하나 고릅니다. 같은 id는 항상 같은 색입니다. */
export const pickCardGradient = (id: string) =>
  CARD_GRADIENTS[id.charCodeAt(0) % CARD_GRADIENTS.length];
