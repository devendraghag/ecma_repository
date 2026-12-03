/*
Program: 06 — try/catch around async loop
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: for await...of
Concept: try/catch around async loop
What you will learn:
How to use for await...of for this use case.
*/

async function* gen(){yield 1; throw new Error("bad");} (async()=>{try{for await(const v of gen()) console.log(v);}catch(e){console.log(e.message);}})();

/*
Expected Output:

1
bad
*/
