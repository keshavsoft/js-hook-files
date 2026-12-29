import { discoverFiles } from "./discoverFiles/index.js";
import { hookPresentFiles } from "./hookPresentFiles/index.js";

/**
 * Orchestrator (v1):
 * 1. discoverFiles    → read app rules & mappings from json-api-builder-input, check disk
 * 2. hookPresentFiles → call js-hook-file for every file physically present
 */
export function hookFiles({ cwd = process.cwd() } = {}) {
    const plan = discoverFiles(cwd);

    if (!plan.pokaExists) {
        return {
            ok: false,
            cwd: plan.cwd,
            poka: plan.poka,
            pokaFile: plan.pokaFile,
            error: `Target host file "${plan.pokaFile}" does not exist in ${plan.cwd}.`,
            results: [],
            summary: { hooked: 0, skipped: 0, missing: 0, errors: 1 }
        };
    }

    const { results, summary } = hookPresentFiles(plan);
    return {
        ok: summary.errors === 0,
        cwd: plan.cwd,
        poka: plan.poka,
        pokaFile: plan.pokaFile,
        canHook: plan.canHook,
        results,
        summary
    };
}
