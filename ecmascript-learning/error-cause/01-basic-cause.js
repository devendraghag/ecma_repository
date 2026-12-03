/*
Program: 01 — wrap an original error
Difficulty: Easy
Feature: Error cause
Concept: wrap an original error
What you will learn:
How to use Error cause for this use case.
*/

const original = new Error("DB down");
const wrapped = new Error("Load user failed", { cause: original });
console.log(wrapped.cause.message);

/*
Expected Output:

DB down
*/
