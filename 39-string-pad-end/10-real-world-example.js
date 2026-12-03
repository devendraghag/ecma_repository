/*
Program: 10 — text report row
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: String.padEnd()
Concept: text report row
What you will learn:
How to use String.padEnd() for this use case.
*/

const name="Widget",qty=3; console.log(name.padEnd(12)+String(qty).padEnd(4));

/*
Expected Output:

Widget      3
*/
