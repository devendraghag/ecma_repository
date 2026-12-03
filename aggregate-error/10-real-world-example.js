/*
Program: 10 - validation collection
Difficulty: Real-world / Interview
Feature: AggregateError
Edition: ES2021
Concept: validation collection
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: validation collection.
*/

const errors = [];
if (!"".length) errors.push(new Error("name"));
if (-1 < 0) errors.push(new Error("age"));
const e = new AggregateError(errors, "invalid");
console.log(e.errors.map((x) => x.message).join(","));
/*
Expected Output:

name,age
*/
