/*
Program: 08 - UTF16 offsets
Difficulty: Hard
Feature: RegExp Match Indices
Edition: ES2022
Concept: UTF16 offsets
What you will learn:
Read start/end offsets for complete matches and capture groups with d. Focus: UTF16 offsets.
*/

console.log(JSON.stringify(/😀/du.exec("a😀b").indices[0]));
/*
Expected Output:

[1,3]
*/
