/*
Program: 09 — aggregate async sequence
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: for await...of
Concept: aggregate async sequence
What you will learn:
How to use for await...of for this use case.
*/

async function* gen(){yield 10;yield 20;yield 30;} (async()=>{let total=0; for await(const v of gen()) total+=v; console.log(total);})();

/*
Expected Output:

60
*/
