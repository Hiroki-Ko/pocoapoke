// ポケモンの区分のチェック（src/lib/category.ts と合わせる）。
// main（本編）・ex・dlc（うみぞこ）・dlc2（どきどき）… DLC が増えても dlc+数字 ならそのまま受け付ける
export function isPokemonCategory(c: unknown): boolean {
  return typeof c === "string" && (c === "main" || c === "ex" || /^dlc\d*$/.test(c));
}
