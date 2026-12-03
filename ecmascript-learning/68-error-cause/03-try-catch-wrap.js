/*
Program: 03 — wrap inside catch
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Error cause
Concept: wrap inside catch
What you will learn:
How to use Error cause for this use case.
*/

try{throw new Error("disk");}catch(e){const wrapped=new Error("Save failed",{cause:e}); console.log(wrapped.cause.message);}

/*
Expected Output:

disk
*/
