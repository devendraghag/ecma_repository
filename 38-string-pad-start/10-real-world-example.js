/*
Program: 10 — transaction row formatting
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: String.padStart()
Concept: transaction row formatting
What you will learn:
How to use String.padStart() for this use case.
*/

const id=7,total=250; console.log(`${String(id).padStart(4,"0")} | ${String(total).padStart(6," ")}`);

/*
Expected Output:

0007 |    250
*/
