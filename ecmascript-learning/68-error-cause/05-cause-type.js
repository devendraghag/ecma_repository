/*
Program: 05 — cause can be inspected
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Error cause
Concept: cause can be inspected
What you will learn:
How to use Error cause for this use case.
*/

const e=new Error("high",{cause:new TypeError("bad type")}); console.log(e.cause instanceof TypeError);

/*
Expected Output:

true
*/
