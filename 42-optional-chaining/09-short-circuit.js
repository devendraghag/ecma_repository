/*
Program: 09 — short-circuit nested lookup
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Optional Chaining ?. 
Concept: short-circuit nested lookup
What you will learn:
How to use Optional Chaining ?.  for this use case.
*/

const data={user:null}; console.log(data.user?.address?.city ?? "UNKNOWN");

/*
Expected Output:

UNKNOWN
*/
