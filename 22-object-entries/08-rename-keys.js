/*
Program: 08 — transform keys
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object.entries()
Concept: transform keys
What you will learn:
How to use Object.entries() for this specific use case.
*/

const upper=Object.fromEntries(Object.entries({a:1}).map(([k,v])=>[k.toUpperCase(),v])); console.log(upper.A);

/*
Expected Output:

1
*/
