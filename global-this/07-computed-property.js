/*
Program: 07 - computed property
Difficulty: Hard
Feature: globalThis
Edition: ES2020
Concept: computed property
What you will learn:
Access the global object consistently while distinguishing local and module bindings. Focus: computed property.
*/

const key = "courseTemporary";
globalThis[key] = 42;
console.log(globalThis[key]);
delete globalThis[key];
/*
Expected Output:

42
*/
