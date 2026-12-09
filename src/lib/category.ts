// ポケモンの区分（図鑑）。本編は全国の図鑑番号、それ以外は区分ごとに 1 から番号を振る。
// DLC が増えたら、ここに 1 行足す（value は dlc3, dlc4 … とする。API は dlc+数字 をそのまま受け付ける）
import { POKEMON_CATEGORY, type PokemonCategory } from "../constants";

export const CATEGORY_INFO: { value: PokemonCategory; label: string }[] = [
  { value: POKEMON_CATEGORY.MAIN, label: "本編" },
  { value: POKEMON_CATEGORY.EX, label: "EX" },
  { value: POKEMON_CATEGORY.DLC, label: "うみぞこ" }, // DLC1
  { value: POKEMON_CATEGORY.DLC2, label: "どきどき" }, // DLC2 どきどきデコレーション
];

export const CATEGORY_ORDER: Record<string, number> = Object.fromEntries(CATEGORY_INFO.map((c, i) => [c.value, i]));

export function categoryLabel(category: string): string {
  return CATEGORY_INFO.find((c) => c.value === category)?.label ?? category.toUpperCase();
}

// 一覧などに出す番号（本編: No.25 ／ ほか: うみぞこ No.12）
export function displayNo(p: { category: string; number: number | null; local_number: number | null }): string {
  if (p.category === POKEMON_CATEGORY.MAIN) return `No.${p.number ?? ""}`;
  return `${categoryLabel(p.category)} No.${p.local_number ?? ""}`;
}
