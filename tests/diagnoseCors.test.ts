import { describe, it, expect, vi } from "vitest";
import { diagnoseCors } from "../src/core/diagnoseCors";
import * as httpUtils from "../src/utils/httpRequest";

describe("diagnoseCors()", () => {
    it("should detect network error", async () => {
        vi.spyOn(httpUtils, "sendTestRequest").mockResolvedValue({
            ok: false,
            headers: {}
        });

        const result = await diagnoseCors("https://example.com");
        expect(result.status).toBe("NETWORK_ERROR");
    });

    it("should detect missing CORS header", async () => {
        vi.spyOn(httpUtils, "sendTestRequest").mockResolvedValue({
            ok: true,
            headers: {}
        });

        const result = await diagnoseCors("https://example.com");
        expect(result.status).toBe("CORS_BLOCKED");
    });

    it("should detect valid CORS header", async () => {
        vi.spyOn(httpUtils, "sendTestRequest").mockResolvedValue({
            ok: true,
            headers: {
                "access-control-allow-origin": "*"
            }
        });

        const result = await diagnoseCors("https://example.com");
        expect(result.status).toBe("OK");
    });
});
