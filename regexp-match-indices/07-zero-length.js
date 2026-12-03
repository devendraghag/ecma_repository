/*
Program: 07 - zero length
Difficulty: Hard
Feature: RegExp Match Indices
Edition: ES2022
Concept: zero length
What you will learn:
Read start/end offsets for complete matches and capture groups with d. Focus: zero length.
*/

console.log(JSON.stringify(/^/d.exec("abc").indices[0]));
/*
Expected Output:

[0,0]
*/
