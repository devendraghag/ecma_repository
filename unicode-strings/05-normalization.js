/*
Program: 05 - normalization
Difficulty: Medium
Feature: Unicode Strings
Edition: ES2015
Concept: normalization
What you will learn:
Distinguish UTF-16 code units, code points, normalization, and Unicode escapes. Focus: normalization.
*/

console.log("e\u0301".normalize("NFC") === "é");
/*
Expected Output:

true
*/
