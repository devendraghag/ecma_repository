/*
Program: 02 - name
Difficulty: Easy
Feature: AggregateError
Edition: ES2021
Concept: name
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: name.
*/

console.log(new AggregateError([]).name);
/*
Expected Output:

AggregateError
*/
