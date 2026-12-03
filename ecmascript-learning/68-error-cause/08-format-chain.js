/*
Program: 08 — format cause chain
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Error cause
Concept: format cause chain
What you will learn:
How to use Error cause for this use case.
*/

const a=new Error("A"); const b=new Error("B",{cause:a}); console.log([b.message,b.cause.message].join(" -> "));

/*
Expected Output:

B -> A
*/
