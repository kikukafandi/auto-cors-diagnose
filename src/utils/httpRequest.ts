import https from "https";
import http from "http";

export interface HttpTestResponse {
    ok: boolean;
    headers: Record<string, string | undefined>;
}

export function sendTestRequest(url: string): Promise<HttpTestResponse> {
    return new Promise<HttpTestResponse>((resolve) => {
        const lib = url.startsWith("https") ? https : http;

        const req = lib.request(
            url,
            { method: "OPTIONS" },
            (res: http.IncomingMessage) => {
                const headers: Record<string, string | undefined> = {};

                Object.entries(res.headers).forEach(([key, val]) => {
                    headers[key.toLowerCase()] = Array.isArray(val) ? val[0] : val ?? undefined;
                });

                resolve({ ok: true, headers });
            }
        );

        req.on("error", () => resolve({ ok: false, headers: {} }));
        req.end();
    });
}
