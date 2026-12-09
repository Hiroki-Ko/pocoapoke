// /pocoapoke/src/lib/pokemonOrder.ts
// 一覧の「通常」表示順: 本編(番号昇順) → EX → うみぞこ → どきどき …（それぞれローカル番号昇順。区分の順は src/lib/category.ts）
import { CATEGORY_ORDER } from "./category";

export function defaultPokemonCompare(
  a: { category: string; number: number | null; local_number: number | null },
  b: { category: string; number: number | null; local_number: number | null },
) {
  const catDiff = (CATEGORY_ORDER[a.category] ?? 99) - (CATEGORY_ORDER[b.category] ?? 99);
  if (catDiff !== 0) return catDiff;
  const aNum = a.number ?? a.local_number ?? 0;
  const bNum = b.number ?? b.local_number ?? 0;
  return aNum - bNum;
}
