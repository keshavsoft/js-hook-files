import fs from "node:fs";
import path from "node:path";
import input from "json-api-builder-input";

const POKA_KEY = "app";
const SCHEMA_CRUD_KEYS = ["create", "read", "update", "delete"];

function toCamel(value) {
    return value
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, ch) => ch.toUpperCase())
        .replace(/[^a-zA-Z0-9]/g, "")
        .replace(/^(.)/, (ch) => ch.toLowerCase());
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function listSchemaTables(cwd) {
    const schemasDir = path.join(cwd, "schemas");
    if (!fs.existsSync(schemasDir) || !fs.statSync(schemasDir).isDirectory()) {
        return [];
    }

    return fs
        .readdirSync(schemasDir, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
        .map((entry) => path.basename(entry.name, ".json"))
        .sort((a, b) => a.localeCompare(b));
}

/**
 * Stage 1 (v2):
 * - When schemas/*.json exist, discover <table>/{create,read,update,delete}.js with routePrefix="/<table>".
 * - Otherwise, fall back to root-level rules.app.canHook from json-api-builder-input.
 */
export function discoverFiles(cwd = process.cwd()) {
    const mappings = input?.mappings || {};
    const rules = input?.rules || {};
    const pokaFile = mappings[POKA_KEY] || "app.js";
    const pokaExists = fs.existsSync(path.join(cwd, pokaFile));
    const tables = listSchemaTables(cwd);

    if (tables.length > 0) {
        const items = [];
        for (const table of tables) {
            const prefix = toCamel(table);
            for (const key of SCHEMA_CRUD_KEYS) {
                const baseFile = mappings[key] || `${key}.js`;
                const file = `${table}/${baseFile}`;
                items.push({
                    key,
                    table,
                    file,
                    importName: `${prefix}${capitalize(key)}`,
                    routePrefix: `/${table}`,
                    exists: fs.existsSync(path.join(cwd, file))
                });
            }
        }

        return {
            cwd,
            mode: "schemas",
            tables,
            poka: POKA_KEY,
            pokaFile,
            pokaExists,
            canHook: SCHEMA_CRUD_KEYS,
            items
        };
    }

    const canHook = rules[POKA_KEY]?.canHook || [];
    const items = canHook.map((key) => {
        const file = mappings[key] || null;
        const exists = file ? fs.existsSync(path.join(cwd, file)) : false;
        return { key, file, importName: null, routePrefix: null, exists };
    });

    return {
        cwd,
        mode: "root",
        tables: [],
        poka: POKA_KEY,
        pokaFile,
        pokaExists,
        canHook,
        items
    };
}
