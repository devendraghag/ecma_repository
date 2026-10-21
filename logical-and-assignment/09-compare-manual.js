/*
Program: 09 — compare equivalent intent
Difficulty: Hard
Feature: Logical AND Assignment &&=
Concept: compare equivalent intent
What you will learn:
How to use Logical AND Assignment &&= for this use case.
*/

let a = "x",
    b = "x";
a &&= "y";
b && (b = "y");
console.log(a, b);

/*
Expected Output:

y y
*/
