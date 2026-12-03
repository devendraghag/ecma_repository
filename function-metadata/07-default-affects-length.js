/*
Program: 07 - default affects length
Difficulty: Hard
Feature: Function Metadata and Name Inference
Edition: ES2015+
Concept: default affects length
What you will learn:
Inspect function names, length, inferred accessor names, and constructor prototypes. Focus: default affects length.
*/

function f(a, b = 1, c) {}
console.log(f.length);
/*
Expected Output:

1
*/
