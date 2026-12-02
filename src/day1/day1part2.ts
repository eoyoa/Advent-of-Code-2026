import { file } from "bun";
import { solution } from "./solution";

const inputFile = file(new URL("./input-puzzle.json", import.meta.url));
const input: number[] = await inputFile.json();
console.log(solution(input, true));
