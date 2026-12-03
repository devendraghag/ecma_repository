/*
Program: 08 — preserve deeper nesting
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.flat()
Concept: preserve deeper nesting
What you will learn:
How to use Array.flat() for this specific use case.
*/

const values=[1,[2,[3,[4]]]]; console.log(JSON.stringify(values.flat(2)));

/*
Expected Output:

[1,2,3,[4]]
*/
