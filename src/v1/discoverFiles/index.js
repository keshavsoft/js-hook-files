import fs from "node:fs";
import path from "node:path";
import input from "json-api-builder-input";

const POKA_KEY = "app";

/**
 * Stage 1: Pull rules.app.canHook + mappings from json-api-builder-input
 * and check which mapped files are physically present in cwd.
 */
export function discoverFiles(cwd = process.cwd()) {
    const mappings = input?.mappings || {};
    const rules = input?.rules || {};
    const pokaFile = mappings[POKA_KEY] || "app.js";
    const pokaExists = fs.existsSync(path.join(cwd, pokaFile));
    const canHook = rules[POKA_KEY]?.canHook || [];

    const items = canHook.map((key) => {
        const file = mappings[key] || null;
        const exists = file ? fs.existsSync(path.join(cwd, file)) : false;
        return { key, file, exists };
    });

    return {
        cwd,
        poka: POKA_KEY,
        pokaFile,
        pokaExists,
        canHook,
        items
    };
}
