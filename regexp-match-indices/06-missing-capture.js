/*
Program: 06 - missing capture
Difficulty: Medium
Feature: RegExp Match Indices
Edition: ES2022
Concept: missing capture
What you will learn:
Read start/end offsets for complete matches and capture groups with d. Focus: missing capture.
*/

console.log(/(a)?b/d.exec("b").indices[1]);
/*
Expected Output:

undefined
*/
