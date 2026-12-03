/*
Program: 07 — merge into existing target
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Object.assign()
Concept: merge into existing target
What you will learn:
How to use Object.assign() for this specific use case.
*/

const config={mode:"dev"}; Object.assign(config,{port:8080}); console.log(`${config.mode}:${config.port}`);

/*
Expected Output:

dev:8080
*/
