/*
Program: 06 - decomposition
Difficulty: Medium
Feature: Unicode Strings
Edition: ES2015
Concept: decomposition
What you will learn:
Distinguish UTF-16 code units, code points, normalization, and Unicode escapes. Focus: decomposition.
*/

console.log("é".normalize("NFD").length);
/*
Expected Output:

2
*/
