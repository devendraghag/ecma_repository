/*
Program: 10 — configuration merging
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Object.assign()
Concept: configuration merging
What you will learn:
How to use Object.assign() for this specific use case.
*/

const defaults={host:"localhost",port:80}; const env={port:8080}; const config=Object.assign({},defaults,env); console.log(`${config.host}:${config.port}`);

/*
Expected Output:

localhost:8080
*/
