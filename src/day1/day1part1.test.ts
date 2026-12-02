import { expect, test } from "bun:test";
import { file } from "bun";
import { solution } from "./solution";

test("part 1", async () => {
  const inputFile = file(new URL("./input-test.json", import.meta.url));
  const input: number[] = await inputFile.json();
  expect(solution(input)).toBe(186276);
});