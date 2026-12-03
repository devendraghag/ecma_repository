/*
Program: 09 — latest status by type
Difficulty: Hard
Feature: Array.findLast()
Concept: latest status by type
What you will learn:
How to use Array.findLast() for this use case.
*/

const history = [{ s: "NEW" }, { s: "PAID" }, { s: "NEW" }];
console.log(history.findLast((x) => x.s === "NEW").s);

/*
Expected Output:

NEW
*/
