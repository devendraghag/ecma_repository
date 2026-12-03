/*
Program: 07 — newest-first view
Difficulty: Medium-Hard
Feature: Array.toReversed()
Concept: newest-first view
What you will learn:
How to use Array.toReversed() for this use case.
*/

const events = ["created", "paid", "shipped"];
console.log(events.toReversed().join(">"));

/*
Expected Output:

shipped>paid>created
*/
