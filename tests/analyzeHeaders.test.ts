import { describe, it, expect } from "vitest";
import { analyzeHeaders } from "../src/core/analyzeHeaders";

describe("analyzeHeaders()", () => {
    it("should detect missing Access-Control-Allow-Origin", () => {
        const headers: Record<string, string | undefined> = {};

        const result = analyzeHeaders(headers);

        expect(result.status).toBe("CORS_BLOCKED");
        expect(result.reason).toBe("missing-allow-origin");
    });

    it("should detect valid Access-Control-Allow-Origin", () => {
        const headers: Record<string, string | undefined> = {
            "access-control-allow-origin": "*",
        };

        const result = analyzeHeaders(headers);

        expect(result.status).toBe("OK");
    });
});
