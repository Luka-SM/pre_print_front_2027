const BASE_URL = "api123"; // troque pela URL real, ex.: "https://api123.com/api"

export async function request<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
        ...options,
    });

    if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
    }

    // Algumas APIs retornam 204 (sem corpo)
    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}