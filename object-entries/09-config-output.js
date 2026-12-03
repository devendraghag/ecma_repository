/*
Program: 09 — format configuration
Difficulty: Hard
Feature: Object.entries()
Concept: format configuration
What you will learn:
How to use Object.entries() for this specific use case.
*/

const config = { host: "localhost", port: 8080 };
console.log(
    Object.entries(config)
        .map(([k, v]) => `${k}=${v}`)
        .join(";")
);

/*
Expected Output:

host=localhost;port=8080
*/
