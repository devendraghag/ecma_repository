/*
Program: 10 - cause chain
Difficulty: Real-world / Interview
Feature: Built-in Error Types
Edition: ES3+
Concept: cause chain
What you will learn:
Distinguish syntax, type, reference, range, URI, eval, and aggregate failures. Focus: cause chain.
*/

const e = new Error("service", { cause: new Error("database") });
console.log(e.message + " <- " + e.cause.message);
/*
Expected Output:

service <- database
*/
