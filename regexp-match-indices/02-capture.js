/*
Program: 02 - capture
Difficulty: Easy
Feature: RegExp Match Indices
Edition: ES2022
Concept: capture
What you will learn:
Read start/end offsets for complete matches and capture groups with d. Focus: capture.
*/

console.log(JSON.stringify(/(ab)/d.exec("zab").indices[1]));
/*
Expected Output:

[1,3]
*/
