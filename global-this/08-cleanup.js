/*
Program: 08 - cleanup
Difficulty: Hard
Feature: globalThis
Edition: ES2020
Concept: cleanup
What you will learn:
Access the global object consistently while distinguishing local and module bindings. Focus: cleanup.
*/

globalThis.courseTemporary = 1;
delete globalThis.courseTemporary;
console.log(Object.hasOwn(globalThis, "courseTemporary"));
/*
Expected Output:

false
*/
