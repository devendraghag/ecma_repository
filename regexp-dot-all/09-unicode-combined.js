/*
Program: 09 - unicode combined
Difficulty: Hard
Feature: RegExp dotAll
Edition: ES2018
Concept: unicode combined
What you will learn:
Allow dot to match line terminators with the s flag. Focus: unicode combined.
*/

const pattern = new RegExp("^.$", "su");
console.log(pattern.test("😀"));
/*
Expected Output:

true
*/
