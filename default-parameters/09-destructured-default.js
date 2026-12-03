/*
Program: 09 — defaults with destructuring
Difficulty: Hard
Feature: Default Parameters
Concept: defaults with destructuring
What you will learn:
How to use Default Parameters for this specific use case.
*/

function connect({ host = "localhost", port = 8080 } = {}) {
    console.log(`${host}:${port}`);
}
connect();

/*
Expected Output:

localhost:8080
*/
