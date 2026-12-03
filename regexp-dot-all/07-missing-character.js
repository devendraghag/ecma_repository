/*
Program: 07 - missing character
Difficulty: Hard
Feature: RegExp dotAll
Edition: ES2018
Concept: missing character
What you will learn:
Allow dot to match line terminators with the s flag. Focus: missing character.
*/

const pattern = new RegExp("a.b", "s");
console.log(pattern.test("ab"));
/*
Expected Output:

false
*/
