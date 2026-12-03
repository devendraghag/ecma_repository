/*
Program: 01 — map then flatten one level
Difficulty: Easy
Feature: Array.flatMap()
Concept: map then flatten one level
What you will learn:
How to use Array.flatMap() for this use case.
*/

console.log([1, 2, 3].flatMap((n) => [n, n * 10]).join(","));

/*
Expected Output:

1,10,2,20,3,30
*/
