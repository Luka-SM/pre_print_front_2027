import { createClient } from "@supabase/supabase-js";

type Database = {
    public: {
        Tables: {
            quiz_results: {
                Row: {
                    id: string;
                    name: string;
                    area: string;
                    questions: number;
                    correct_answers: number;
                    time: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    area: string;
                    questions: number;
                    correct_answers: number;
                    time: string;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    area?: string;
                    questions?: number;
                    correct_answers?: number;
                    time?: string;
                    created_at?: string;
                };
                Relationships: [];
            };
        };
        Views: Record<string, never>;
        Functions: Record<string, never>;
        Enums: Record<string, never>;
        CompositeTypes: Record<string, never>;
    };
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (Boolean(supabaseUrl) !== Boolean(supabaseAnonKey)) {
    throw new Error("Set both VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.");
}

export const supabase = supabaseUrl && supabaseAnonKey
    ? createClient<Database>(supabaseUrl, supabaseAnonKey)
    : null;

export function requireSupabase() {
    if (supabase) {
        return supabase;
    }

    if (import.meta.env.PROD) {
        throw new Error(
            "The shared ranking is not configured. Add the Supabase URL and public key before building.",
        );
    }

    return null;
}

export function subscribeToResultChanges(
    onChange: () => void,
    onError: (error: Error) => void,
) {
    if (!supabase) {
        return () => {};
    }

    const channel = supabase
        .channel("public-quiz-results")
        .on(
            "postgres_changes",
            { event: "INSERT", schema: "public", table: "quiz_results" },
            onChange,
        )
        .subscribe((status, error) => {
            if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
                onError(error ?? new Error(`Supabase Realtime status: ${status}`));
            }
        });

    return () => {
        void supabase.removeChannel(channel);
    };
}
