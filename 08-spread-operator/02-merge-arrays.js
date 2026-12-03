/*
Program: 02 — merge arrays
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Spread Operator
Concept: merge arrays
What you will learn:
How to use Spread Operator for this specific use case.
*/

const merged = [...[1,2], ...[3,4]];
console.log(merged.join(","));

/*
Expected Output:

1,2,3,4
*/
