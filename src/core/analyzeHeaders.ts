import { DiagnoseResult } from "./diagnoseCors";

export function analyzeHeaders(
    headers: Record<string, string | undefined>
): DiagnoseResult {
    const allowOrigin = headers["access-control-allow-origin"];

    if (!allowOrigin) {
        return {
            status: "CORS_BLOCKED",
            reason: "missing-allow-origin",
            details: "Header Access-Control-Allow-Origin tidak ditemukan.",
            solution:
                "Tambahkan header 'Access-Control-Allow-Origin: *' atau domain client tertentu.",
        };
    }

    return {
        status: "OK",
        details: "Header CORS terlihat tersedia.",
    };
}
