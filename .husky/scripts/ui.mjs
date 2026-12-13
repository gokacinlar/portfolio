import { spawnSync } from "node:child_process";

const isTTY = process.stdout.isTTY && !process.env.NO_COLOR;

const code = (c) => (isTTY ? `\x1b[${c}m` : "");

export const color = {
	reset: code("0"),
	bold: code("1"),
	dim: code("2"),
	red: code("31"),
	green: code("32"),
	yellow: code("33"),
	cyan: code("36"),
};

export function header(title) {
	console.log(`\n${color.bold}${color.cyan}▸ ${title}${color.reset}`);
}

export function info(message) {
	console.log(`\n${color.dim}• ${message}${color.reset}`);
}

export function success(message) {
	console.log(`\n${color.green}✔${color.reset} ${message}`);
}

export function warn(message) {
	console.log(`\n${color.yellow}⚠${color.reset} ${message}`);
}

export function fail(message, hint) {
	console.error(`\n${color.red}✖${color.reset} ${color.bold}${message}${color.reset}`);
	if (hint) {
		console.error(`\n${color.yellow}↳ Hint:${color.reset} ${hint}`);
	}
}

export function run(cmd, args, options = {}) {
	return spawnSync(cmd, args, {
		encoding: "utf8",
		stdio: options.inherit ? "inherit" : "pipe",
		...options,
	});
}

export function runStep(label, cmd, args, { hint, showOutputOnPass = false } = {}) {
	const start = performance.now();
	const result = run(cmd, args);
	const ms = Math.round(performance.now() - start);

	if (result.status === 0) {
		success(`${label} ${color.dim}(${ms}ms)${color.reset}`);
		if (showOutputOnPass && result.stdout?.trim()) {
			console.log(result.stdout.trimEnd());
		}
		return true;
	}

	fail(`${label} ${color.dim}(${ms}ms)${color.reset}`, hint);
	const output = [result.stdout, result.stderr].filter(Boolean).join("\n").trim();

	if (output) {
		console.error("");
		console.error(output);
		console.error("");
	}

	return false;
}