import { expect, test } from "bun:test";
import { file } from "bun";
import { solution } from "./solution";

test("part 2", async () => {
  const inputFile = file(new URL("./input-test.json", import.meta.url));
  const input: number[] = await inputFile.json();
  expect(solution(input, true)).toBe(193050);
});