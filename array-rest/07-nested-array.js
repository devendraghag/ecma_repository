/*
Program: 07 — rest with nested values
Difficulty: Medium-Hard
Feature: Array Rest
Concept: rest with nested values
What you will learn:
How to use Array Rest for this use case.
*/

const [first, ...rest] = [1, [2, 3], 4];
console.log(first, JSON.stringify(rest));

/*
Expected Output:

1 [[2,3],4]
*/
