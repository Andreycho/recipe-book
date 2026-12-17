export function splitInstructions(instructions: string): string[] {
  return instructions
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== '' && !/^step\s*\d+:?$/i.test(line));
}
