import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const MAX_BODY_BYTES = 16 * 1024;
const AREA_QUESTION_COUNTS = Object.freeze({
    "Back-End": 7,
    "Front-End": 7,
    "UX/UI": 5,
    Infraestrutura: 5,
    Comunicação: 5,
    Business: 5,
});

const defaultResultsFile = fileURLToPath(
    new URL("./data/results.json", import.meta.url),
);

class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}

function sendJson(response, statusCode, data) {
    response.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
    });
    response.end(JSON.stringify(data));
}

async function readJsonBody(request) {
    const chunks = [];
    let size = 0;
    let tooLarge = false;

    for await (const chunk of request) {
        size += chunk.length;
        if (size > MAX_BODY_BYTES) {
            tooLarge = true;
        } else {
            chunks.push(chunk);
        }
    }

    if (tooLarge) {
        throw new ApiError(413, "Request body is too large.");
    }

    try {
        return JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
        throw new ApiError(400, "Request body must be valid JSON.");
    }
}

function validateResult(input) {
    if (!input || typeof input !== "object" || Array.isArray(input)) {
        throw new ApiError(400, "A result object is required.");
    }

    const name = typeof input.name === "string" ? input.name.trim() : "";
    if (!name || name.length > 60) {
        throw new ApiError(400, "Name must contain between 1 and 60 characters.");
    }

    const questionCount = Object.hasOwn(AREA_QUESTION_COUNTS, input.area)
        ? AREA_QUESTION_COUNTS[input.area]
        : undefined;
    if (!questionCount) {
        throw new ApiError(400, "Area is not supported.");
    }

    if (input.questions !== questionCount) {
        throw new ApiError(400, "Question count does not match the selected area.");
    }

    if (
        !Number.isInteger(input.correctAnswers) ||
        input.correctAnswers < 0 ||
        input.correctAnswers > questionCount
    ) {
        throw new ApiError(400, "Correct answers must be within the quiz score range.");
    }

    if (
        typeof input.time !== "string" ||
        !/^\d+:[0-5]\d$/.test(input.time)
    ) {
        throw new ApiError(400, "Time must use the mm:ss format.");
    }

    return {
        id: randomUUID(),
        name,
        area: input.area,
        questions: questionCount,
        correctAnswers: input.correctAnswers,
        time: input.time,
        createdAt: new Date().toISOString(),
    };
}

async function readResults(resultsFile) {
    try {
        const content = await readFile(resultsFile, "utf8");
        const results = JSON.parse(content);
        if (!Array.isArray(results)) {
            throw new Error("Stored results must be a JSON array.");
        }
        return results;
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }
        throw error;
    }
}

async function writeResults(resultsFile, results) {
    await mkdir(dirname(resultsFile), { recursive: true });
    const temporaryFile = `${resultsFile}.${randomUUID()}.tmp`;
    await writeFile(temporaryFile, JSON.stringify(results, null, 2), {
        encoding: "utf8",
        flag: "wx",
    });
    await rename(temporaryFile, resultsFile);
}

export function createApiServer({
    resultsFile = process.env.RESULTS_FILE ?? defaultResultsFile,
} = {}) {
    const resolvedResultsFile = resolve(resultsFile);
    let writeQueue = Promise.resolve();

    const appendResult = (result) => {
        const operation = writeQueue.then(async () => {
            const results = await readResults(resolvedResultsFile);
            results.push(result);
            await writeResults(resolvedResultsFile, results);
        });
        writeQueue = operation.catch(() => {});
        return operation;
    };

    return createServer(async (request, response) => {
        const { pathname } = new URL(request.url, "http://localhost");

        if (request.method === "GET" && pathname === "/health") {
            sendJson(response, 200, { status: "ok" });
            return;
        }

        if (request.method === "GET" && pathname === "/results") {
            try {
                sendJson(response, 200, await readResults(resolvedResultsFile));
            } catch (error) {
                console.error("Failed to read quiz results:", error);
                sendJson(response, 500, { message: "Could not read quiz results." });
            }
            return;
        }

        if (request.method === "POST" && pathname === "/results") {
            try {
                const result = validateResult(await readJsonBody(request));
                await appendResult(result);
                sendJson(response, 201, { id: result.id });
            } catch (error) {
                if (error instanceof ApiError) {
                    sendJson(response, error.statusCode, { message: error.message });
                    return;
                }

                console.error("Failed to save quiz result:", error);
                sendJson(response, 500, { message: "Could not save quiz result." });
            }
            return;
        }

        sendJson(response, 404, { message: "Route not found." });
    });
}

const isDirectExecution =
    process.argv[1] &&
    pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (isDirectExecution) {
    const port = Number(process.env.PORT ?? 3001);
    const server = createApiServer();

    server.on("error", (error) => {
        console.error("Could not start the API server:", error);
        process.exitCode = 1;
    });

    server.listen(port, "127.0.0.1", () => {
        console.log(`Quiz API listening at http://127.0.0.1:${port}`);
    });
}
