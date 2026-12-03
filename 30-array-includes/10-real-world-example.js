/*
Program: 10 — blocked-status check
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.includes()
Concept: blocked-status check
What you will learn:
How to use Array.includes() for this specific use case.
*/

const blocked=["CANCELLED","FAILED"]; const status="FAILED"; console.log(blocked.includes(status)?"STOP":"CONTINUE");

/*
Expected Output:

STOP
*/
