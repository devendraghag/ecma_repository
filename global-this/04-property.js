/*
Program: 04 - property
Difficulty: Medium
Feature: globalThis
Edition: ES2020
Concept: property
What you will learn:
Access the global object consistently while distinguishing local and module bindings. Focus: property.
*/

globalThis.courseFlag = true;
console.log(globalThis.courseFlag);
delete globalThis.courseFlag;
/*
Expected Output:

true
*/
