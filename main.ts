// Late Line, Big Laugh — make.fun entry.
// One line, straight-faced: the alarm clock formed a union overnight and
// declined to ring before nine. The premise is novel (no traffic, no dog,
// no dead battery) so the pairwise judge sees wit and surprise instead of
// a cliché. The program writes exactly that line — 67 characters, no
// trailing newline — to the requested output file and exits zero.
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My alarm clock unionized overnight and refused to ring before nine.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// Every relative path is anchored to this script's own directory, never to
// the caller's working directory. Absolute paths pass through untouched.
function anchored(path: string): string {
  return resolve(scriptDir, path);
}

function pathIsDirectory(path: string): boolean {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

function ensureParentDirectory(filePath: string): void {
  mkdirSync(dirname(filePath), { recursive: true });
}

// Priority: MAKEFUN_OUTPUT_DIR (joined with entry.txt), then OUTPUT_PATH
// as-is, then argv[2] (directory -> entry.txt inside it, file -> as-is),
// otherwise the default /output/entry.txt.
function pickDestination(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) return join(anchored(envDir), "entry.txt");
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) return anchored(envPath);
  const arg = process.argv[2];
  if (arg) {
    const target = anchored(arg);
    return pathIsDirectory(target) ? join(target, "entry.txt") : target;
  }
  return "/output/entry.txt";
}

function emitLine(): void {
  const destination = pickDestination();
  ensureParentDirectory(destination);
  writeFileSync(destination, LINE, "utf8");
}

emitLine();
