/*
Program: 07 — service layer context
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Error cause
Concept: service layer context
What you will learn:
How to use Error cause for this use case.
*/

const repository=()=>{throw new Error("connection");}; try{repository();}catch(e){const serviceErr=new Error("User lookup failed",{cause:e}); console.log(serviceErr.cause.message);}

/*
Expected Output:

connection
*/
