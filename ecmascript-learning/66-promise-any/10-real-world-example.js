/*
Program: 10 — first successful data provider
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Real-world / Interview
Feature: Promise.any()
Concept: first successful data provider
What you will learn:
How to use Promise.any() for this use case.
*/

const provider=(name,ok,ms)=>new Promise((r,j)=>setTimeout(()=>ok?r(name):j(new Error(`${name} failed`)),ms)); Promise.any([provider("primary",false,1),provider("backup",true,5)]).then(v=>console.log(v));

/*
Expected Output:

backup
*/
