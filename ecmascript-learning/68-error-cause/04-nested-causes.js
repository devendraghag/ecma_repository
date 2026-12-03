/*
Program: 04 — nested cause chain
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Error cause
Concept: nested cause chain
What you will learn:
How to use Error cause for this use case.
*/

const root=new Error("root"); const middle=new Error("middle",{cause:root}); const top=new Error("top",{cause:middle}); console.log(top.cause.cause.message);

/*
Expected Output:

root
*/
