/*
Program: 06 - delete
Difficulty: Medium
Feature: JSON parse
Edition: ES5
Concept: delete
What you will learn:
Parse structured data and transform or delete values with a reviver. Focus: delete.
*/

const x = JSON.parse('{"id":1,"secret":2}', (k, v) =>
    k === "secret" ? undefined : v
);
console.log(JSON.stringify(x));
/*
Expected Output:

{"id":1}
*/
