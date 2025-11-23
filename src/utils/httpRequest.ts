import https from "https";
import http from "http";

export interface HttpTestResponse {
    ok: boolean;
    status: number;
    responseTime: number;
    url: string;
    headers: Record<string, string | undefined>;
}

export function sendTestRequest(url: string): Promise<HttpTestResponse> {
    return new Promise<HttpTestResponse>((resolve) => {
        const start = Date.now();
        const lib = url.startsWith("https") ? https : http;

        const req = lib.request(
            url,
            {
                method: "OPTIONS",
                headers: {
                    "Origin": "https://example.com",
                    "Access-Control-Request-Method": "GET"
                }
            },
            (res: http.IncomingMessage) => {
                const headers: Record<string, string | undefined> = {};

                Object.entries(res.headers).forEach(([key, val]) => {
                    headers[key.toLowerCase()] =
                        Array.isArray(val) ? val[0] : val ?? undefined;
                });

                resolve({
                    ok: true,
                    status: res.statusCode || 0,
                    responseTime: Date.now() - start,
                    url,
                    headers
                });
            }
        );

        req.on("error", () =>
            resolve({
                ok: false,
                status: 0,
                responseTime: Date.now() - start,
                url,
                headers: {}
            })
        );

        req.end();
    });
}
