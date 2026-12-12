import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApiServer } from "./server.js";

let server;
let baseUrl;
let temporaryDirectory;

beforeEach(async () => {
    temporaryDirectory = await mkdtemp(join(tmpdir(), "preprint-api-test-"));
    server = createApiServer({
        resultsFile: join(temporaryDirectory, "results.json"),
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
});

afterEach(async () => {
    await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
    });
    await rm(temporaryDirectory, { recursive: true, force: true });
});

test("stores quiz results and returns them from GET /results", async () => {
    const created = await fetch(`${baseUrl}/results`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: "  Ana  ",
            area: "Front-End",
            questions: 7,
            correctAnswers: 6,
            time: "01:23",
        }),
    });

    assert.equal(created.status, 201);
    assert.ok((await created.json()).id);

    const response = await fetch(`${baseUrl}/results`);
    const results = await response.json();

    assert.equal(response.status, 200);
    assert.equal(results.length, 1);
    assert.equal(results[0].name, "Ana");
    assert.equal(results[0].area, "Front-End");
    assert.equal(results[0].correctAnswers, 6);
    assert.equal(results[0].time, "01:23");
});

test("rejects a score that does not match the quiz area", async () => {
    const response = await fetch(`${baseUrl}/results`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: "Ana",
            area: "UX/UI",
            questions: 7,
            correctAnswers: 6,
            time: "01:23",
        }),
    });

    assert.equal(response.status, 400);
    assert.match((await response.json()).message, /Question count/);
});
