/*
Program: 01 - load
Difficulty: Easy
Feature: Dynamic import
Edition: ES2020
Concept: load
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: load.
*/

const m = await import("./support.js");
console.log(m.value);
/*
Expected Output:

7
*/
