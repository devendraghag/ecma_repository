/*
Program: 02 — target mutation
Difficulty: Easy
Feature: Object.assign()
Concept: target mutation
What you will learn:
How to use Object.assign() for this specific use case.
*/

const target = { a: 1 };
Object.assign(target, { b: 2 });
console.log(target.b);

/*
Expected Output:

2
*/
