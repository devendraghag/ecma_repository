/*
Program: 05 - emoji
Difficulty: Medium
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: emoji
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: emoji.
*/

const pattern = new RegExp("\\p{Emoji}", "u");
console.log(pattern.test("😀"));
/*
Expected Output:

true
*/
