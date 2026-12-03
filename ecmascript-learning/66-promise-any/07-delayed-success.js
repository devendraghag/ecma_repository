/*
Program: 07 — fastest successful result
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Medium-Hard
Feature: Promise.any()
Concept: fastest successful result
What you will learn:
How to use Promise.any() for this use case.
*/

const p=(v,ms,ok=true)=>new Promise((r,j)=>setTimeout(()=>ok?r(v):j(v),ms)); Promise.any([p("bad",1,false),p("B",10),p("A",5)]).then(console.log);

/*
Expected Output:

A
*/
