/*
Program: 10 — processing pipeline
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Higher-Order Functions
Concept: processing pipeline
What you will learn:
How to use Higher-Order Functions for this use case.
*/

const pipeline=(value,...steps)=>steps.reduce((v,step)=>step(v),value); const result=pipeline([1,2,3,4],a=>a.filter(x=>x%2===0),a=>a.map(x=>x*10),a=>a.reduce((s,x)=>s+x,0)); console.log(result);

/*
Expected Output:

60
*/
