/*
Program: 03 - Error subclass
Difficulty: Easy
Feature: AggregateError
Edition: ES2021
Concept: Error subclass
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: Error subclass.
*/

console.log(new AggregateError([]) instanceof Error);
/*
Expected Output:

true
*/
