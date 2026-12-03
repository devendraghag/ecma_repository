/*
Program: 07 — first source result
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Medium-Hard
Feature: Promise.race()
Concept: first source result
What you will learn:
How to use Promise.race() for this use case.
*/

const source=(v,ms)=>new Promise(r=>setTimeout(()=>r(v),ms)); Promise.race([source("A",15),source("B",5),source("C",10)]).then(console.log);

/*
Expected Output:

B
*/
