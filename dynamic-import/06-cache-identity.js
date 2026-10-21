/*
Program: 06 - cache identity
Difficulty: Medium
Feature: Dynamic import
Edition: ES2020
Concept: cache identity
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: cache identity.
*/

const a = await import("./support.js"),
    b = await import("./support.js");
console.log(a === b);
/*
Expected Output:

true
*/
