/*
Program: 06 — dynamic lookup
Difficulty: Medium
Feature: Object.keys()
Concept: dynamic lookup
What you will learn:
How to use Object.keys() for this specific use case.
*/

const config = { host: "localhost", port: 8080 };
for (const k of Object.keys(config)) console.log(k);

/*
Expected Output:

host
port
*/
