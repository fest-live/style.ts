import { access } from "node:fs/promises";
import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import { spawn } from "node:child_process";
import { build } from "vite";

const root = resolve(import.meta.dirname, "..");
const outDir = resolve(root, ".tmp-tests/animation");

const testFiles = [
    resolve(root, "test/css-animation.node.test.ts"),
    resolve(root, "test/lifecycle.node.test.ts"),
];

const existing = [];
for (const file of testFiles) {
    try {
        await access(file);
        existing.push(file);
    } catch {
        // skip missing lifecycle test until later tasks
    }
}

if (existing.length === 0) {
    console.error("No animation test files found");
    process.exit(1);
}

await rm(outDir, { recursive: true, force: true });

const bundled = [];
for (const entry of existing) {
    const base = entry.split("/").pop().replace(/\.ts$/, ".mjs");
    const output = resolve(outDir, base);
    await build({
        root,
        configFile: false,
        logLevel: "warn",
        resolve: {
            alias: [
                { find: "@fest-lib/core", replacement: resolve(root, "../core.ts/src/index.ts") },
                { find: "@fest-lib/dom", replacement: resolve(root, "../dom.ts/src/index.ts") },
                { find: "@fest-lib/style-lib", replacement: resolve(root, "src/index.ts") },
                { find: "@fest-lib/object", replacement: resolve(root, "../object.ts/src/index.ts") },
            ],
        },
        build: {
            emptyOutDir: false,
            target: "esnext",
            minify: false,
            sourcemap: "inline",
            outDir,
            lib: {
                entry,
                formats: ["es"],
                fileName: () => base,
            },
            rollupOptions: {
                external: [/^node:/],
                treeshake: {
                    moduleSideEffects: true,
                },
            },
        },
    });
    bundled.push(output);
}

const child = spawn(process.execPath, ["--test", "--test-force-exit", ...bundled], {
    cwd: root,
    stdio: "inherit",
});

child.once("exit", (code) => process.exit(code ?? 1));
