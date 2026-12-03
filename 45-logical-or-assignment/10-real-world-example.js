/*
Program: 10 — configuration defaults
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Logical OR Assignment ||=
Concept: configuration defaults
What you will learn:
How to use Logical OR Assignment ||= for this use case.
*/

const cfg={port:0,host:""}; cfg.port ||= 8080; cfg.host ||= "localhost"; console.log(`${cfg.host}:${cfg.port}`);

/*
Expected Output:

localhost:8080
*/
