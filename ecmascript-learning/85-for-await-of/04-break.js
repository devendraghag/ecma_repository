/*
Program: 04 — break async loop
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: for await...of
Concept: break async loop
What you will learn:
How to use for await...of for this use case.
*/

async function* gen(){yield 1;yield 2;yield 3;} (async()=>{for await(const v of gen()){console.log(v); if(v===2) break;}})();

/*
Expected Output:

1
2
*/
