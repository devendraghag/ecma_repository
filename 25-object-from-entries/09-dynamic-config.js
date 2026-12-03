/*
Program: 09 — dynamic configuration
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object.fromEntries()
Concept: dynamic configuration
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const entries=[["host","localhost"],["port",8080]]; const config=Object.fromEntries(entries); console.log(`${config.host}:${config.port}`);

/*
Expected Output:

localhost:8080
*/
