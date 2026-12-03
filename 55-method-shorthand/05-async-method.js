/*
Program: 05 — async concise method
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Method Shorthand
Concept: async concise method
What you will learn:
How to use Method Shorthand for this use case.
*/

const service={async load(){return 5;}}; service.load().then(console.log);

/*
Expected Output:

5
*/
