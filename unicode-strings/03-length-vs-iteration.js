/*
Program: 03 - length vs iteration
Difficulty: Easy
Feature: Unicode Strings
Edition: ES2015
Concept: length vs iteration
What you will learn:
Distinguish UTF-16 code units, code points, normalization, and Unicode escapes. Focus: length vs iteration.
*/

console.log("😀".length, [..."😀"].length);
/*
Expected Output:

2 1
*/
