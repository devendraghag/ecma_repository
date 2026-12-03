/*
Program: 04 — transform entries
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object.entries()
Concept: transform entries
What you will learn:
How to use Object.entries() for this specific use case.
*/

const entries=Object.entries({a:1,b:2}).map(([k,v])=>[k,v*10]); console.log(JSON.stringify(entries));

/*
Expected Output:

[["a",10],["b",20]]
*/
