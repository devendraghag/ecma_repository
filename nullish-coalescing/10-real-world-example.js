/*
Program: 10 — config resolution
Difficulty: Real-world / Interview
Feature: Nullish Coalescing ??
Concept: config resolution
What you will learn:
How to use Nullish Coalescing ?? for this use case.
*/

const env = { port: 0, host: null };
const port = env.port ?? 8080;
const host = env.host ?? "localhost";
console.log(`${host}:${port}`);

/*
Expected Output:

localhost:0
*/
