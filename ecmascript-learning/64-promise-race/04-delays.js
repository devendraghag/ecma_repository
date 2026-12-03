/*
Program: 04 — faster delayed result wins
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Medium
Feature: Promise.race()
Concept: faster delayed result wins
What you will learn:
How to use Promise.race() for this use case.
*/

const p=(v,ms)=>new Promise(r=>setTimeout(()=>r(v),ms)); Promise.race([p("slow",20),p("fast",5)]).then(console.log);

/*
Expected Output:

fast
*/
