/*
Program: 04 - script
Difficulty: Medium
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: script
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: script.
*/

const pattern = new RegExp("^\\p{Script=Greek}+$", "u");
console.log(pattern.test("αβ"));
/*
Expected Output:

true
*/
