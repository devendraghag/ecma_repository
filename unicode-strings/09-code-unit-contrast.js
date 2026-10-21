/*
Program: 09 - code unit contrast
Difficulty: Hard
Feature: Unicode Strings
Edition: ES2015
Concept: code unit contrast
What you will learn:
Distinguish UTF-16 code units, code points, normalization, and Unicode escapes. Focus: code unit contrast.
*/

console.log("😀".charCodeAt(0) === "😀".codePointAt(0));
/*
Expected Output:

false
*/
