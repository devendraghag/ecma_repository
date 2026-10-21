/*
Program: 07 - iterable input
Difficulty: Hard
Feature: AggregateError
Edition: ES2021
Concept: iterable input
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: iterable input.
*/

console.log(new AggregateError(new Set(["A", "B"])).errors.length);
/*
Expected Output:

2
*/
