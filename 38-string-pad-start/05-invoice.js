/*
Program: 05 — invoice number
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: String.padStart()
Concept: invoice number
What you will learn:
How to use String.padStart() for this use case.
*/

console.log(`INV-${String(25).padStart(5,"0")}`);

/*
Expected Output:

INV-00025
*/
