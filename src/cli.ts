import { diagnoseCors, DiagnoseResult } from "./core/diagnoseCors";
import pc from "picocolors";

const args = process.argv.slice(2);
const url = args.find((a) => !a.startsWith("--"));
const useJson = args.includes("--json");
const useVerbose = args.includes("--verbose");

if (!url) {
    console.log(pc.yellow("Usage: ") + pc.cyan("auto-cors-diagnose <url> [--json] [--verbose]"));
    process.exit(1);
}

console.log(pc.cyan("Running CORS diagnosis for: ") + pc.bold(url) + "\n");

diagnoseCors(url)
    .then((result) => {
        if (useJson) {
            console.log(JSON.stringify(result, null, 2));
            process.exit(0);
        }

        if (useVerbose) {
            renderVerboseOutput(result);
        } else {
            renderColoredOutput(result);
        }
    })
    .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : "Unknown error occurred";
        console.log(pc.red("✖ Error: ") + message);
    });

function renderColoredOutput(result: DiagnoseResult) {
    console.log(pc.bold("=== RESULT ==="));

    if (result.status === "OK") {
        console.log(pc.green("✔ CORS OK"));
        console.log(pc.blue("Details: ") + result.details);
    }

    if (result.status === "CORS_BLOCKED") {
        console.log(pc.red("✖ CORS BLOCKED"));
        if (result.reason) console.log(pc.red("Reason: ") + result.reason);
        if (result.details) console.log(pc.yellow("Details: ") + result.details);
        if (result.solution) console.log(pc.cyan("Solution: ") + pc.bold(result.solution));
    }

    if (result.status === "NETWORK_ERROR") {
        console.log(pc.red("✖ NETWORK ERROR"));
        console.log(pc.yellow("Details: ") + result.details);
    }

    renderAlignedHeaders(result.rawHeaders || {});

    console.log(pc.green("\n✔ Finished.\n"));
    waitForQuit();
}


function renderAlignedHeaders(headers: Record<string, string | string[] | undefined>) {
    console.log("\n" + pc.bold("=== RAW HEADERS ==="));

    const entries = Object.entries(headers);
    const keyWidth = Math.max(...entries.map(([k]) => k.length), 5);

    for (const [key, val] of entries) {
        console.log(
            pc.blue(key.padEnd(keyWidth)) +
            " : " +
            pc.white(val ? String(val) : "")
        );
    }
}


function renderVerboseOutput(result: DiagnoseResult) {
    console.log(pc.bold(pc.blue("=== VERBOSE MODE ===")));

    // ------------------ REQUEST INFO ------------------
    console.log(pc.bold("\n[ REQUEST INFO ]"));
    console.log(pc.blue("URL       : ") + pc.white(result.url || "unknown"));
    console.log(pc.blue("Method    : ") + pc.white("OPTIONS (Preflight)"));
    console.log(pc.blue("Timestamp : ") + pc.white(new Date().toISOString()));

    // ------------------ RESPONSE INFO ------------------
    console.log(pc.bold("\n[ RESPONSE STATUS ]"));
    console.log(pc.blue("Status Code : ") + pc.white(result.statusCode ?? "unknown"));
    console.log(pc.blue("Time        : ") + pc.white(result.responseTime + "ms"));

    // ------------------ ANALYSIS RESULT ------------------
    console.log(pc.bold("\n[ ANALYSIS ]"));

    if (result.status === "OK") {
        console.log(pc.green("✔ CORS OK"));
        console.log("Explanation : " + pc.white(result.details));
    }

    if (result.status === "CORS_BLOCKED") {
        console.log(pc.red("✖ CORS BLOCKED"));
        if (result.reason) console.log("Reason      : " + pc.red(result.reason));
        if (result.details) console.log("Details     : " + pc.yellow(result.details));
        if (result.solution)
            console.log("Solution    : " + pc.cyan(result.solution));
    }

    if (result.status === "NETWORK_ERROR") {
        console.log(pc.red("✖ NETWORK ERROR"));
        console.log("Details     : " + pc.yellow(result.details));
    }

    console.log(pc.green("\n✔ Finished.\n"));
    waitForQuit();
}


function waitForQuit() {
    console.log(pc.dim("Press 'q' to quit...\n"));

    process.stdin.setRawMode(true);
    process.stdin.resume();

    process.stdin.on("data", (data) => {
        const key = data.toString().trim().toLowerCase();
        if (key === "q") {
            console.log(pc.green("✔ Goodbye!\n"));
            process.exit(0);
        }
    });
}
