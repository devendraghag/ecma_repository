/*
Program: 10 - bound metadata
Difficulty: Real-world / Interview
Feature: Function Metadata and Name Inference
Edition: ES2015+
Concept: bound metadata
What you will learn:
Inspect function names, length, inferred accessor names, and constructor prototypes. Focus: bound metadata.
*/

function format(prefix, id) {}
const f = format.bind(null, "ORD");
console.log(f.name, f.length);
/*
Expected Output:

bound format 1
*/
