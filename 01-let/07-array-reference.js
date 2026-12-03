/*
Program: 07 — reassigning an array binding
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: let
Concept: reassigning an array binding
What you will learn:
How to use let for this specific use case.
*/

let items = ["A", "B"];
console.log(items.join(","));
items = [...items, "C"];
console.log(items.join(","));

/*
Expected Output:

A,B
A,B,C
*/
