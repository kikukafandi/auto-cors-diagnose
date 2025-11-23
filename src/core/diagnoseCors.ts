import { sendTestRequest, HttpTestResponse } from "../utils/httpRequest";
import { analyzeHeaders } from "./analyzeHeaders";

export interface DiagnoseResult {
    status: "OK" | "CORS_BLOCKED" | "NETWORK_ERROR";
    reason?: string;
    details?: string;
    solution?: string;
    rawHeaders?: Record<string, string | undefined>;

    url?: string;
    statusCode?: number;
    responseTime?: number;
}

export async function diagnoseCors(url: string): Promise<DiagnoseResult> {
    const response: HttpTestResponse = await sendTestRequest(url);

    // NETWORK ERROR
    if (!response.ok) {
        return {
            status: "NETWORK_ERROR",
            reason: "network-request-failed",
            details: "Gagal mengirim request test OPTIONS.",
            rawHeaders: response.headers,

            // FIX verbose fields
            url: response.url,
            statusCode: response.status,
            responseTime: response.responseTime
        };
    }

    // ANALISIS CORS
    const analysis = analyzeHeaders(response.headers);

    return {
        ...analysis,
        rawHeaders: response.headers,

        url: response.url,
        statusCode: response.status,
        responseTime: response.responseTime
    };
}
