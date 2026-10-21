/*
Program: 05 — latest matching log
Difficulty: Medium
Feature: Array.findLast()
Concept: latest matching log
What you will learn:
How to use Array.findLast() for this use case.
*/

const logs = [{ t: "INFO" }, { t: "ERROR" }, { t: "ERROR" }];
console.log(logs.findLast((x) => x.t === "ERROR").t);

/*
Expected Output:

ERROR
*/
