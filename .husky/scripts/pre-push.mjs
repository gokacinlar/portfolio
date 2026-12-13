import { color, header, run, runStep, success } from "./ui.mjs";

const branchRes = run("git", ["rev-parse", "--abbrev-ref", "HEAD"]);
const branch = branchRes.status === 0 ? branchRes.stdout.trim() : "unknown";

header(`Pre-push checks (${branch})`);

let ok = true;

// Full TypeScript check
if (!runStep("TypeScript (tsc --noEmit)", "npx", ["tsc", "--noEmit"], {
	hint: "Fix TypeScript errors before pushing.",
})) {
	ok = false;
}

if (!ok) {
	console.error(`\n${color.red}${color.bold} Push aborted. ${color.reset} Fix the checks above and retry.\n`);
	process.exit(1);
}

success(`${color.bold}All pre-push checks passed. Ready to push.${color.reset}\n`);