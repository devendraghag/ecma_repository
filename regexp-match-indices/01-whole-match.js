/*
Program: 01 - whole match
Difficulty: Easy
Feature: RegExp Match Indices
Edition: ES2022
Concept: whole match
What you will learn:
Read start/end offsets for complete matches and capture groups with d. Focus: whole match.
*/

console.log(JSON.stringify(/a/d.exec("cat").indices[0]));
/*
Expected Output:

[1,2]
*/
