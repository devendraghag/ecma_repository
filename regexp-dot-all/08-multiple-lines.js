/*
Program: 08 - multiple lines
Difficulty: Hard
Feature: RegExp dotAll
Edition: ES2018
Concept: multiple lines
What you will learn:
Allow dot to match line terminators with the s flag. Focus: multiple lines.
*/

const pattern = new RegExp("^a.*b$", "s");
console.log(pattern.test("a\nx\nb"));
/*
Expected Output:

true
*/
