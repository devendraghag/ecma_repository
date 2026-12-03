/*
Program: 03 — if-block scope
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: let
Concept: if-block scope
What you will learn:
How to use let for this specific use case.
*/

let status = "outside";
if (true) {
    let status = "inside";
    console.log(status);
}
console.log(status);

/*
Expected Output:

inside
outside
*/
