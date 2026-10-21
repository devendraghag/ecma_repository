/*
Program: 03 — two fixed values then rest
Difficulty: Easy
Feature: Array Rest
Concept: two fixed values then rest
What you will learn:
How to use Array Rest for this use case.
*/

const [a, b, ...rest] = [1, 2, 3, 4];
console.log(a, b, rest.length);

/*
Expected Output:

1 2 2
*/
