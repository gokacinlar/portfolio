import { existsSync } from "node:fs";
import { color, header, info, run, runStep, success } from "./ui.mjs";

function getStagedFiles() {
	const res = run("git", ["diff", "--cached", "--name-only", "--diff-filter=ACMR"]);
	if (res.status !== 0) {
		return [];
	}
	return res.stdout
		.split("\n")
		.map((f) => f.trim())
		.filter((f) => f.length > 0 && existsSync(f));
}

function restage(files) {
	if (files.length > 0) {
		run("git", ["add", ...files]);
	}
}

header("Pre-commit checks");

const staged = getStagedFiles();
if (staged.length === 0) {
	info("No staged files to check.");
	process.exit(0);
}

info(`Checking ${staged.length} staged file(s)`);

let ok = true;

// 1. Biome check
const biomeFiles = staged.filter(
	(f) => f.startsWith("src/") && /\.(ts|tsx|js|jsx|mjs|cjs|json|jsonc)$/.test(f),
);

if (biomeFiles.length > 0) {
	const passed = runStep(
		`Biome (${biomeFiles.length} file${biomeFiles.length === 1 ? "" : "s"})`,
		"npx",
		["@biomejs/biome", "check", "--write", "--no-errors-on-unmatched", ...biomeFiles],
		{ hint: 'Fix remaining Biome diagnostics or run "npm run lint:fix".' },
	);

	restage(biomeFiles);

	if (!passed) {
		ok = false;
	}
}

// 2. Stylelint (auto-fix & re-stage SCSS files)
const scssFiles = staged.filter((f) => /^src\/assets\/scss\/.*\.scss$/.test(f));
if (scssFiles.length > 0) {
	const passed = runStep(
		`Stylelint (${scssFiles.length} file${scssFiles.length === 1 ? "" : "s"})`,
		"npx",
		["stylelint", "--fix", "--quiet", ...scssFiles],
		{ hint: 'Run "npm run lint:scss:fix" to inspect SCSS issues.' },
	);
	restage(scssFiles);
	if (!passed) {
		ok = false
	};
}

// 3. TypeScript type-check when TS files or tsconfig change
const tsFiles = staged.filter((f) => /\.(ts|tsx)$/.test(f) || f === "tsconfig.json");
if (tsFiles.length > 0) {
	const passed = runStep("TypeScript (tsc --noEmit)", "npx", ["tsc", "--noEmit"], {
		hint: "Fix the TypeScript errors reported above.",
	});
	if (!passed) ok = false;
}

if (!ok) {
	console.error(`\n${color.red}${color.bold}Commit aborted.${color.reset} Fix the checks above and retry.\n`);
	process.exit(1);
}

success(`${color.bold}All pre-commit checks passed.${color.reset}\n`);