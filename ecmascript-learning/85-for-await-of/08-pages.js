/*
Program: 08 — process pages sequentially
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: for await...of
Concept: process pages sequentially
What you will learn:
How to use for await...of for this use case.
*/

async function* pages(){yield [1,2];yield [3];} (async()=>{for await(const page of pages()) console.log(page.join(","));})();

/*
Expected Output:

1,2
3
*/
