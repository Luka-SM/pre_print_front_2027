import { request } from "./api";
import { requireSupabase } from "./supabase";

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

export async function saveQuizResult(payload: QuizResultPayload): Promise<QuizResultResponse> {
    const supabase = requireSupabase();
    if (supabase) {
        const { data, error } = await supabase
            .from("quiz_results")
            .insert({
                name: payload.name,
                area: payload.area,
                questions: payload.questions,
                correct_answers: payload.correctAnswers,
                time: payload.time,
            })
            .select("id")
            .single();
        if (error) {
            throw new Error(`Could not save quiz result: ${error.message}`);
        }
        return { id: data.id };
    }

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

function groupAndSortResults(results: ApiResult[]): ScoresByArea {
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

export async function getScores(): Promise<ScoresByArea> {
    const supabase = requireSupabase();
    if (supabase) {
        const { data, error } = await supabase
            .from("quiz_results")
            .select("id, name, area, correct_answers, time");
        if (error) {
            throw new Error(`Could not load quiz results: ${error.message}`);
        }

        return groupAndSortResults(
            data.map((item) => ({
                id: item.id,
                name: item.name,
                area: item.area,
                correctAnswers: item.correct_answers,
                time: item.time,
            })),
        );
    }

    const results = await request<ApiResult[]>("/results", { method: "GET" });
    return groupAndSortResults(results);
}