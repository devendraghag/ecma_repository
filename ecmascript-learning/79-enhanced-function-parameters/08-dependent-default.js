/*
Program: 08 — parameter default based on earlier parameter
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Enhanced Function Parameters
Concept: parameter default based on earlier parameter
What you will learn:
How to use Enhanced Function Parameters for this use case.
*/

function total(price,tax=price*0.18){console.log(price+tax);} total(100);

/*
Expected Output:

118
*/
