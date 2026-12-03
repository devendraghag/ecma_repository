/*
Program: 01 — head and remaining
Difficulty: Easy
Feature: Array Rest
Concept: head and remaining
What you will learn:
How to use Array Rest for this use case.
*/

const [first, ...rest] = [1, 2, 3];
console.log(first, rest.join(","));

/*
Expected Output:

1 2,3
*/
