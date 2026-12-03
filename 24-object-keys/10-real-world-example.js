/*
Program: 10 — schema-style validation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Object.keys()
Concept: schema-style validation
What you will learn:
How to use Object.keys() for this specific use case.
*/

const payload={id:1,total:500,status:"NEW"}; const allowed=new Set(["id","total","status"]); console.log(Object.keys(payload).every(k=>allowed.has(k)));

/*
Expected Output:

true
*/
