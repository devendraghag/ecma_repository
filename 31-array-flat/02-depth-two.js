/*
Program: 02 — custom depth
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.flat()
Concept: custom depth
What you will learn:
How to use Array.flat() for this specific use case.
*/

console.log([1,[2,[3]]].flat(2).join(","));

/*
Expected Output:

1,2,3
*/
