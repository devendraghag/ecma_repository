/*
Program: 03 — flatten all levels
Difficulty: Easy
Feature: Array.flat()
Concept: flatten all levels
What you will learn:
How to use Array.flat() for this specific use case.
*/

console.log([1, [2, [3, [4]]]].flat(Infinity).join(","));

/*
Expected Output:

1,2,3,4
*/
