/*
Program: 07 — newest-first view
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Array.toReversed()
Concept: newest-first view
What you will learn:
How to use Array.toReversed() for this use case.
*/

const events=["created","paid","shipped"]; console.log(events.toReversed().join(">"));

/*
Expected Output:

shipped>paid>created
*/
