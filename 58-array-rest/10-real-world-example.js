/*
Program: 10 — structured sequence processing
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array Rest
Concept: structured sequence processing
What you will learn:
How to use Array Rest for this use case.
*/

const record=["ORDER",101,"A","B","C"]; const [type,id,...items]=record; console.log(`${type}:${id}:${items.length}`);

/*
Expected Output:

ORDER:101:3
*/
