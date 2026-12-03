/*
Program: 05 — timeout race
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Medium
Feature: Promise.race()
Concept: timeout race
What you will learn:
How to use Promise.race() for this use case.
*/

const work=new Promise(r=>setTimeout(()=>r("work"),5)); const timeout=new Promise((_,j)=>setTimeout(()=>j(new Error("timeout")),20)); Promise.race([work,timeout]).then(console.log).catch(e=>console.log(e.message));

/*
Expected Output:

work
*/
