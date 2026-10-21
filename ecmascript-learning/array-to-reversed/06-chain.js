/*
Program: 06 — chain with map
Difficulty: Medium
Feature: Array.toReversed()
Concept: chain with map
What you will learn:
How to use Array.toReversed() for this use case.
*/

console.log(
    [1, 2, 3]
        .toReversed()
        .map((x) => x * 2)
        .join(",")
);

/*
Expected Output:

6,4,2
*/
