/*
Program: 08 — nested reference sharing
Difficulty: Hard
Feature: Array Spread
Concept: nested reference sharing
What you will learn:
How to use Array Spread for this use case.
*/

const a = [[1]];
const b = [...a];
b[0][0] = 9;
console.log(a[0][0]);

/*
Expected Output:

9
*/
