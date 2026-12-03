/*
Program: 06 — dynamic grouping key
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Computed Property Names
Concept: dynamic grouping key
What you will learn:
How to use Computed Property Names for this use case.
*/

const type="ADMIN"; const groups={[type]:["A"]}; console.log(groups.ADMIN[0]);

/*
Expected Output:

A
*/
