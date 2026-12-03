/*
Program: 03 - explicit expression name
Difficulty: Easy
Feature: Function Metadata and Name Inference
Edition: ES2015+
Concept: explicit expression name
What you will learn:
Inspect function names, length, inferred accessor names, and constructor prototypes. Focus: explicit expression name.
*/

const f = function internal() {};
console.log(f.name);
/*
Expected Output:

internal
*/
