/*
Program: 03 - nonletter
Difficulty: Easy
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: nonletter
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: nonletter.
*/

const pattern = new RegExp("^\\P{Letter}+$", "u");
console.log(pattern.test("123"));
/*
Expected Output:

true
*/
