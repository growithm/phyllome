export const GOLDEN_ANGLE = 137.50776405003785;

export interface Point {
  x: number;
  y: number;
}

export const calculatePhyllotaxisPosition = (
  index: number,
  centerX: number,
  centerY: number,
  scale: number = 38,      // ← ここを38くらいに爆上げ（前は15だった）
  spread: number = 1.5     // ちょっと広がり追加
): Point => {
  const angle = index * GOLDEN_ANGLE * (Math.PI / 180);
  const radius = scale * Math.sqrt(index + 1) * spread;

  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle),
  };
};