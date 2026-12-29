import { hookPair } from "js-hook-file";

/**
 * Stage 2: For every file physically present on disk, delegate hooking to js-hook-file.
 */
export function hookPresentFiles(plan) {
    const results = [];
    let hooked = 0;
    let skipped = 0;
    let missing = 0;
    let errors = 0;

    for (const item of plan.items) {
        if (!item.file) {
            results.push({ key: item.key, file: null, status: "missing", reason: "no mapping in input" });
            missing++;
            continue;
        }

        if (!item.exists) {
            results.push({ key: item.key, file: item.file, status: "missing", reason: "not on disk" });
            missing++;
            continue;
        }

        const res = hookPair({
            cwd: plan.cwd,
            raka: item.key,
            poka: plan.poka,
            rakaFile: item.file,
            importName: item.importName || null,
            routePrefix: item.routePrefix || null
        });
        if (!res.ok) {
            const reason = res.raka?.error || res.poka?.error || res.validate?.error || res.hook?.error || "failed";
            results.push({ key: item.key, file: item.file, status: "error", state: res.validate?.state || null, reason });
            errors++;
        } else if (res.written) {
            results.push({
                key: item.key,
                file: item.file,
                status: "hooked",
                state: res.validate?.state || null,
                importInserted: Boolean(res.hook?.importInserted),
                consumeInserted: Boolean(res.hook?.consumeInserted)
            });
            hooked++;
        } else {
            results.push({
                key: item.key,
                file: item.file,
                status: "skipped",
                state: res.validate?.state || null,
                reason: "already hooked"
            });
            skipped++;
        }
    }

    return {
        results,
        summary: { hooked, skipped, missing, errors }
    };
}
