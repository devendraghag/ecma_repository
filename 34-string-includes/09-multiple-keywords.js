/*
Program: 09 — multiple substring checks
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: String.includes()
Concept: multiple substring checks
What you will learn:
How to use String.includes() for this use case.
*/

const text="order paid and shipped"; console.log(["paid","shipped"].every(k=>text.includes(k)));

/*
Expected Output:

true
*/
