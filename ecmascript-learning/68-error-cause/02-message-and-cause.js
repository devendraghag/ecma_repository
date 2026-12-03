/*
Program: 02 — keep high and low level messages
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Error cause
Concept: keep high and low level messages
What you will learn:
How to use Error cause for this use case.
*/

const low=new Error("timeout"); const high=new Error("Service failed",{cause:low}); console.log(`${high.message}:${high.cause.message}`);

/*
Expected Output:

Service failed:timeout
*/
