/*
Program: 08 - global var redeclaration
Difficulty: Hard
Feature: Direct and Indirect eval
Edition: ES1+
Concept: global var redeclaration
What you will learn:
Global var bindings introduced by eval can be redeclared; included in the ES2025 semantic update..
*/

(0, eval)("var courseEvalValue = 1");
(0, eval)("var courseEvalValue = 2");
console.log(globalThis.courseEvalValue);
delete globalThis.courseEvalValue;
/*
Expected Output:

2
*/
