/*
Program: 09 — redundant service pattern
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Promise.any()
Concept: redundant service pattern
What you will learn:
How to use Promise.any() for this use case.
*/

const s1=Promise.reject("down"); const s2=Promise.resolve("data"); Promise.any([s1,s2]).then(v=>console.log(`DATA:${v}`));

/*
Expected Output:

DATA:data
*/
