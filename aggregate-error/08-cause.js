/*
Program: 08 - cause
Difficulty: Hard
Feature: AggregateError
Edition: ES2021
Concept: cause
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: cause.
*/

const e = new AggregateError(["A"], "batch", { cause: new Error("root") });
console.log(e.cause.message);
/*
Expected Output:

root
*/
