/*
Program: 07 - legacy regexp compile
Difficulty: Hard
Feature: Legacy ECMAScript Compatibility Features
Edition: ES1–Annex B
Concept: legacy regexp compile
What you will learn:
Keep non-recommended legacy APIs identifiable and explain their compatibility-only status with isolated examples. Focus: legacy regexp compile.
*/

const re = /a/;
re.compile("b");
console.log(re.test("b"));
/*
Expected Output:

true
*/
