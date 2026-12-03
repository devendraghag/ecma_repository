/*
Program: 04 — destructure returned array
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array Rest
Concept: destructure returned array
What you will learn:
How to use Array Rest for this use case.
*/

function data(){return ["OK",1,2,3];} const [status,...values]=data(); console.log(status,values.join(","));

/*
Expected Output:

OK 1,2,3
*/
