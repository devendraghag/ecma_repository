/*
Program: 08 - aggregate
Difficulty: Hard
Feature: Built-in Error Types
Edition: ES3+
Concept: aggregate
What you will learn:
Distinguish syntax, type, reference, range, URI, eval, and aggregate failures. Focus: aggregate.
*/

console.log(new AggregateError([new Error("bad")], "batch").errors.length);
/*
Expected Output:

1
*/
