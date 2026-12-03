/*
Program: 05 - namespace
Difficulty: Medium
Feature: Dynamic import
Edition: ES2020
Concept: namespace
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: namespace.
*/

const m = await import("./support.js");
console.log(typeof m.add);
/*
Expected Output:

function
*/
