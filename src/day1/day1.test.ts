import { expect, test, describe, beforeAll } from "bun:test";
import { file } from "bun";
import { solution } from "./solution";

describe("day 1", () => {
  let input: number[]
  beforeAll(async () => {
    const inputFile = file(new URL("./input-test.json", import.meta.url));
    input = await inputFile.json();
  })
  test("part 1", async () => {
    expect(solution(input)).toBe(186276);
  });
  test("part 2", async () => {
    expect(solution(input, true)).toBe(193050);
  });
});
