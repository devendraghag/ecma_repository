/*
Program: 06 - ordinary character
Difficulty: Medium
Feature: RegExp dotAll
Edition: ES2018
Concept: ordinary character
What you will learn:
Allow dot to match line terminators with the s flag. Focus: ordinary character.
*/

const pattern = new RegExp("a.b", "s");
console.log(pattern.test("axb"));
/*
Expected Output:

true
*/
