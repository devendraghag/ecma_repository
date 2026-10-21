/*
Program: 10 - multiline record
Difficulty: Real-world / Interview
Feature: RegExp dotAll
Edition: ES2018
Concept: multiline record
What you will learn:
Allow dot to match line terminators with the s flag. Focus: multiline record.
*/

const pattern = new RegExp("^BEGIN.*END$", "s");
console.log(pattern.test("BEGIN\nitem\nEND"));
/*
Expected Output:

true
*/
