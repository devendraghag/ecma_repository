/*
Program: 05 - arbitrary errors
Difficulty: Medium
Feature: AggregateError
Edition: ES2021
Concept: arbitrary errors
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: arbitrary errors.
*/

const e = new AggregateError(["A", 42]);
console.log(e.errors.join(","));
/*
Expected Output:

A,42
*/
