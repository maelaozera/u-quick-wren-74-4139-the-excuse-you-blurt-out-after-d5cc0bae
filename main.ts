// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const setup = "Well, the delete query ran in 0.4 seconds.";
const punchline = "Fastest migration we've ever shipped.";
const entry = `${setup} ${punchline}`;

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

function writeEntry(path: string, text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry(outputPath, entry);
