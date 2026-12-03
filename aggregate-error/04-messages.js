/*
Program: 04 - messages
Difficulty: Medium
Feature: AggregateError
Edition: ES2021
Concept: messages
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: messages.
*/

const e = new AggregateError([new Error("A"), new Error("B")]);
console.log(e.errors.map((x) => x.message).join(","));
/*
Expected Output:

A,B
*/
