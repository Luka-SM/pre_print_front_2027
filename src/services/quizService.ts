import { request } from "./api";

/* ---------- POST: salvar resultado ---------- */

export interface QuizResultPayload {
    name: string;
    area: string;
    questions: number;
    correctAnswers: number;
    time: string;
}

export interface QuizResultResponse {
    id: string;
}

export function saveQuizResult(payload: QuizResultPayload) {
    return request<QuizResultResponse>("/results", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

/* ---------- GET: buscar placar ---------- */

// Formato que o componente Score já usa
export interface ScoreEntry {
    position: string;
    name: string;
    points: number;
    time: string;
}

export type ScoresByArea = Record<string, ScoreEntry[]>;

interface ApiResult {
    id: string;
    name: string;
    area: string;
    correctAnswers: number;
    time: string;
}

const timeToSeconds = (time: string) => {
    const [m, s] = time.split(":").map(Number);
    return m * 60 + s;
};

export async function getScores(): Promise<ScoresByArea> {
    const results = await request<ApiResult[]>("/results", { method: "GET" });

    const grouped: ScoresByArea = {};

    for (const item of results) {
        if (!grouped[item.area]) grouped[item.area] = [];
        grouped[item.area].push({
            position: "",
            name: item.name,
            points: item.correctAnswers,
            time: item.time,
        });
    }

    for (const area in grouped) {
        grouped[area].sort(
            (a, b) =>
                b.points - a.points ||
                timeToSeconds(a.time) - timeToSeconds(b.time)
        );

        grouped[area] = grouped[area].map((entry, index) => ({
            ...entry,
            position: String(index + 1).padStart(2, "0"),
        }));
    }

    return grouped;
}