/*
Program: 01 - construct
Difficulty: Easy
Feature: AggregateError
Edition: ES2021
Concept: construct
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: construct.
*/

const e = new AggregateError([new Error("A"), new Error("B")], "batch failed");
console.log(e.message, e.errors.length);
/*
Expected Output:

batch failed 2
*/
