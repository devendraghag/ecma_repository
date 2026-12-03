/*
Program: 08 — exclude without delete
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object Rest
Concept: exclude without delete
What you will learn:
How to use Object Rest for this use case.
*/

const original={a:1,b:2}; const {b,...kept}=original; console.log(JSON.stringify(original),JSON.stringify(kept));

/*
Expected Output:

{"a":1,"b":2} {"a":1}
*/
