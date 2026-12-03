/*
Program: 09 - arrow no prototype
Difficulty: Hard
Feature: Function Metadata and Name Inference
Edition: ES2015+
Concept: arrow no prototype
What you will learn:
Inspect function names, length, inferred accessor names, and constructor prototypes. Focus: arrow no prototype.
*/

console.log(
    Object.hasOwn(() => {}, "prototype"),
    Object.hasOwn(function () {}, "prototype")
);
/*
Expected Output:

false true
*/
