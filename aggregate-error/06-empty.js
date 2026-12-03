/*
Program: 06 - empty
Difficulty: Medium
Feature: AggregateError
Edition: ES2021
Concept: empty
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: empty.
*/

console.log(new AggregateError([]).errors.length);
/*
Expected Output:

0
*/
