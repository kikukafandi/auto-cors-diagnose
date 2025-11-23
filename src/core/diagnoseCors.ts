import { sendTestRequest, HttpTestResponse } from "../utils/httpRequest";
import { analyzeHeaders } from "./analyzeHeaders";

export interface DiagnoseResult {
    status: "OK" | "CORS_BLOCKED" | "NETWORK_ERROR";
    reason?: string;
    details?: string;
    solution?: string;
    rawHeaders?: Record<string, string | undefined>;
}

export async function diagnoseCors(url: string): Promise<DiagnoseResult> {
    const response: HttpTestResponse = await sendTestRequest(url);

    if (!response.ok) {
        return {
            status: "NETWORK_ERROR",
            reason: "network-request-failed",
            details: "Gagal mengirim request test OPTIONS.",
        };
    }

    const analysis: DiagnoseResult = analyzeHeaders(response.headers);

    return {
        ...analysis,
        rawHeaders: response.headers,
    };
}
