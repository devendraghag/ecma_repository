/*
Program: 09 — shorthand in mapping
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object Property Shorthand
Concept: shorthand in mapping
What you will learn:
How to use Object Property Shorthand for this use case.
*/

const ids=[1,2]; console.log(JSON.stringify(ids.map(id=>({id}))));

/*
Expected Output:

[{"id":1},{"id":2}]
*/
