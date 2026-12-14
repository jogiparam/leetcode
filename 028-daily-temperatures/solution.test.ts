import { describe, expect, it } from "vitest";
import { dailyTemperatures } from "./solution";

describe("dailyTemperatures", () => {
  it("solves the classic example", () => {
    expect(
      dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]),
    ).toEqual([1, 1, 4, 2, 1, 1, 0, 0]);
  });

  it("handles strictly increasing temperatures", () => {
    expect(dailyTemperatures([30, 40, 50, 60])).toEqual([1, 1, 1, 0]);
  });

  it("returns zeros when it never gets warmer", () => {
    expect(dailyTemperatures([60, 50, 40, 30])).toEqual([0, 0, 0, 0]);
  });

  it("equal temperatures do not count as warmer", () => {
    expect(dailyTemperatures([70, 70, 71])).toEqual([2, 1, 0]);
  });

  it("handles a single day", () => {
    expect(dailyTemperatures([50])).toEqual([0]);
  });
});
