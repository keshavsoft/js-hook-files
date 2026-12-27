#!/usr/bin/env node
import { hookFiles } from "../src/index.js";

const rawArgs = process.argv.slice(2);
const asJson = rawArgs.includes("--json");
const args = rawArgs.filter((arg) => arg !== "--json");

if (args.some((a) => ["--help", "-h", "help"].includes(a.toLowerCase()))) {
    console.log("js-hook-files — zero-arg auto-hooker for app.js");
    console.log("Reads rules/mappings from json-api-builder-input, checks files on disk,");
    console.log("and calls js-hook-file for every file physically present.");
    console.log("");
    console.log("Usage:");
    console.log("  js-hook-files           # auto-hook all present files into app.js");
    console.log("  js-hook-files --json    # machine-readable execution summary");
    process.exit(0);
}

const result = hookFiles({ cwd: process.cwd() });

if (asJson) {
    console.log(JSON.stringify(result, null, 2));
} else if (result.error) {
    console.error(result.error);
} else {
    console.log(`Execution Summary -> ${result.pokaFile}`);
    for (const r of result.results) {
        const name = (r.file || r.key).padEnd(22);
        if (r.status === "hooked") console.log(`  hooked   ${name} (${r.state})`);
        else if (r.status === "skipped") console.log(`  skipped  ${name} (${r.reason})`);
        else if (r.status === "missing") console.log(`  missing  ${name} (${r.reason})`);
        else console.error(`  error    ${name} (${r.reason})`);
    }
    const s = result.summary;
    console.log("");
    console.log(`Done! hooked=${s.hooked}, skipped=${s.skipped}, missing=${s.missing}, errors=${s.errors}`);
}

process.exit(result.ok ? 0 : 1);
