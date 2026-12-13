import { readFileSync } from "node:fs";
import { color, fail, header, success } from "./ui.mjs";

const msgPath = process.argv[2];
if (!msgPath) {
	process.exit(0);
}

const raw = readFileSync(msgPath, "utf8");
const firstLine = raw
	.split("\n")
	.map((l) => l.trim())
	.find((l) => l.length > 0 && !l.startsWith("#"));

if (!firstLine) {
	header("Commit message check");
	fail("Commit message is empty.");
	process.exit(1);
}

// Allow merge/revert/fixup/version commits plus `<type>: <subject>`
const ALLOWED_TYPES =
	"add|fix|update|refactor|style|docs|test|chore|build|ci|perf|revert|remove|migrate";
const pattern = new RegExp(
	`^(?:(${ALLOWED_TYPES})(?:\\([^)]+\\))?:\\s+.+|version\\s+\\d+\\.\\d+\\.\\d+.*|Merge\\b.*|Revert\\b.*|fixup!\\s+.*|squash!\\s+.*)$`,
	"i",
);

if (!pattern.test(firstLine)) {
	header("Commit message check");
	fail(
		`Invalid commit message: "${firstLine}"`,
		`Use "<type>: <summary>" (e.g. "add: parallax effect", "fix: htmx routing", "update: blog dates").`,
	);
	console.error(
		`  ${color.dim}Allowed types: ${ALLOWED_TYPES.replaceAll("|", ", ")}${color.reset}\n`,
	);
	process.exit(1);
}

success(`Commit message: ${color.dim}${firstLine}${color.reset}`);