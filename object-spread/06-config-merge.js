/*
Program: 06 — merge defaults and overrides
Difficulty: Medium
Feature: Object Spread
Concept: merge defaults and overrides
What you will learn:
How to use Object Spread for this use case.
*/

const cfg = { ...{ host: "localhost", port: 80 }, ...{ port: 8080 } };
console.log(`${cfg.host}:${cfg.port}`);

/*
Expected Output:

localhost:8080
*/
