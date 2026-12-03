/*
Program: 02 - default
Difficulty: Easy
Feature: Dynamic import
Edition: ES2020
Concept: default
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: default.
*/

const m = await import("./support.js");
console.log(m.default);
/*
Expected Output:

module
*/
