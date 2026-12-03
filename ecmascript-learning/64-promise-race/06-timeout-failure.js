/*
Program: 06 — timeout can win
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Medium
Feature: Promise.race()
Concept: timeout can win
What you will learn:
How to use Promise.race() for this use case.
*/

const work=new Promise(r=>setTimeout(()=>r("work"),20)); const timeout=new Promise((_,j)=>setTimeout(()=>j(new Error("timeout")),5)); Promise.race([work,timeout]).catch(e=>console.log(e.message));

/*
Expected Output:

timeout
*/
