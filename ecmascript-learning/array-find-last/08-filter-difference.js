/*
Program: 08 — findLast returns one value
Difficulty: Hard
Feature: Array.findLast()
Concept: findLast returns one value
What you will learn:
How to use Array.findLast() for this use case.
*/

const a = [2, 4, 6];
console.log(
    a.findLast((x) => x % 2 === 0),
    a.filter((x) => x % 2 === 0).length
);

/*
Expected Output:

6 3
*/
