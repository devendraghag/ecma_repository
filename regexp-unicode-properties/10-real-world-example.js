/*
Program: 10 - unicode username
Difficulty: Real-world / Interview
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: unicode username
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: unicode username.
*/

const pattern = new RegExp("^[\\p{Letter}\\p{Number}_]+$", "u");
console.log(pattern.test("Asha_42"));
/*
Expected Output:

true
*/
