/*
Program: 08 — filter strings by term
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: String.includes()
Concept: filter strings by term
What you will learn:
How to use String.includes() for this use case.
*/

console.log(["java","javascript","python"].filter(x=>x.includes("java")).join(","));

/*
Expected Output:

java,javascript
*/
