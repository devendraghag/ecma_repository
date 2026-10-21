/*
Program: 02 — skip then rest
Difficulty: Easy
Feature: Array Rest
Concept: skip then rest
What you will learn:
How to use Array Rest for this use case.
*/

const [first, , ...rest] = [1, 2, 3, 4];
console.log(first, rest.join(","));

/*
Expected Output:

1 3,4
*/
