/*
Program: 04 - method name
Difficulty: Medium
Feature: Function Metadata and Name Inference
Edition: ES2015+
Concept: method name
What you will learn:
Inspect function names, length, inferred accessor names, and constructor prototypes. Focus: method name.
*/

const x = { read() {} };
console.log(x.read.name);
/*
Expected Output:

read
*/
