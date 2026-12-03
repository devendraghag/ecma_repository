/*
Program: 03 — filter values
Difficulty: Easy
Feature: Object.values()
Concept: filter values
What you will learn:
How to use Object.values() for this specific use case.
*/

console.log(
    Object.values({ a: 1, b: 2, c: 3 })
        .filter((v) => v > 1)
        .join(",")
);

/*
Expected Output:

2,3
*/
