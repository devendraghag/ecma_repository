/*
Program: 10 — recent event history
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.at()
Concept: recent event history
What you will learn:
How to use Array.at() for this use case.
*/

const events=["CREATED","PAID","SHIPPED"]; console.log(`latest:${events.at(-1)}`);

/*
Expected Output:

latest:SHIPPED
*/
