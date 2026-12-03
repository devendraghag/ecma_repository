/*
Program: 04 — reverse object records
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.toReversed()
Concept: reverse object records
What you will learn:
How to use Array.toReversed() for this use case.
*/

const rows=[{id:1},{id:2}]; console.log(rows.toReversed().map(x=>x.id).join(","));

/*
Expected Output:

2,1
*/
