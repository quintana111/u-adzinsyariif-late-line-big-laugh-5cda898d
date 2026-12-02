import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "My alarm clock unionized overnight and refused to ring before nine.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    return resolve(scriptDir, outputDir, "entry.txt");
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return resolve(scriptDir, outputPath);
  }

  const arg = process.argv[2];
  if (arg) {
    const candidate = resolve(scriptDir, arg);
    if (existsSync(candidate) && statSync(candidate).isDirectory()) {
      return join(candidate, "entry.txt");
    }
    if (extname(candidate) === ".txt") {
      return candidate;
    }
    return join(candidate, "entry.txt");
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
process.exit(0);
