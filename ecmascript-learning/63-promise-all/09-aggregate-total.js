/*
Program: 09 — aggregate async results
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Promise.all()
Concept: aggregate async results
What you will learn:
How to use Promise.all() for this use case.
*/

Promise.all([100,200,300].map(v=>Promise.resolve(v))).then(v=>console.log(v.reduce((a,b)=>a+b,0)));

/*
Expected Output:

600
*/
