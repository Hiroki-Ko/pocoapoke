import { describe, it, expect } from "vitest";
import { CATEGORY_INFO, displayNo } from "./category";
import { defaultPokemonCompare } from "./pokemonOrder";
import { isPokemonCategory } from "../../functions/lib/category";

const p = (category: string, number: number | null, local_number: number | null) => ({ category, number, local_number });

describe("区分（本編・EX・DLC）", () => {
  it("登録画面の区分は 本編・EX・うみぞこ・どきどき", () => {
    expect(CATEGORY_INFO.map((c) => [c.value, c.label])).toEqual([
      ["main", "本編"],
      ["ex", "EX"],
      ["dlc", "うみぞこ"],
      ["dlc2", "どきどき"],
    ]);
  });
  it("番号の表示: 本編は No.、ほかは区分名をつける", () => {
    expect(displayNo(p("main", 25, null))).toBe("No.25");
    expect(displayNo(p("ex", null, 3))).toBe("EX No.3");
    expect(displayNo(p("dlc", null, 12))).toBe("うみぞこ No.12");
    expect(displayNo(p("dlc2", null, 5))).toBe("どきどき No.5");
  });
  it("並び順は 本編 → EX → うみぞこ → どきどき、同じ区分の中は番号順", () => {
    const list = [p("dlc2", null, 1), p("dlc", null, 2), p("main", 3, null), p("ex", null, 1), p("dlc", null, 1)];
    expect(list.sort(defaultPokemonCompare).map((x) => `${x.category}${x.number ?? x.local_number}`)).toEqual(["main3", "ex1", "dlc1", "dlc2", "dlc21"]);
  });
});

describe("API の区分チェック", () => {
  it("main・ex・dlc・dlc2（今後の dlc3 なども）を受け付け、それ以外は受け付けない", () => {
    expect(["main", "ex", "dlc", "dlc2", "dlc3"].map(isPokemonCategory)).toEqual([true, true, true, true, true]);
    expect(["DLC", "dlcx", "", null, "foo"].map(isPokemonCategory)).toEqual([false, false, false, false, false]);
  });
});
