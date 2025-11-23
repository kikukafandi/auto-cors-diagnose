import { describe, it, expect } from "vitest";
import { sendTestRequest } from "../src/utils/httpRequest";
import http from "http";

describe("sendTestRequest()", () => {
    it("should read headers from a local server", async () => {
        const server = http.createServer((req, res) => {
            res.setHeader("Access-Control-Allow-Origin", "*");
            res.end();
        });

        // Start server
        await new Promise<void>((resolve) => server.listen(9001, resolve));

        const result = await sendTestRequest("http://localhost:9001");

        expect(result.ok).toBe(true);
        expect(result.headers["access-control-allow-origin"]).toBe("*");

        server.close();
    });
});
