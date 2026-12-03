/*
Program: 10 — log classification
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: String.includes()
Concept: log classification
What you will learn:
How to use String.includes() for this use case.
*/

const log="ERROR payment gateway timeout"; console.log(log.includes("ERROR")&&log.includes("timeout")?"ALERT":"IGNORE");

/*
Expected Output:

ALERT
*/
