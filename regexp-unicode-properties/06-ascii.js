/*
Program: 06 - ascii
Difficulty: Medium
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: ascii
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: ascii.
*/

const pattern = new RegExp("^\\p{ASCII}+$", "u");
console.log(pattern.test("ABC"));
/*
Expected Output:

true
*/
