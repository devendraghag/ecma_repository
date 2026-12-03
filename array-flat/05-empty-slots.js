/*
Program: 05 — empty slots removed at flattened levels
Difficulty: Medium
Feature: Array.flat()
Concept: empty slots removed at flattened levels
What you will learn:
How to use Array.flat() for this specific use case.
*/

const arr = [1, , [2, , 3]];
console.log(arr.flat().join(","));

/*
Expected Output:

1,2,3
*/
