/*
Program: 06 — load configuration before continuing
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Top-Level await
Concept: load configuration before continuing
What you will learn:
How to use Top-Level await for this use case.
*/

const loadConfig = async () => ({ host: "localhost", port: 8080 });
const config = await loadConfig();
console.log(`${config.host}:${config.port}`);

/*
Expected Output:

localhost:8080
*/
