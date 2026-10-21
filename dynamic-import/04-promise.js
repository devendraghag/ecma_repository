/*
Program: 04 - promise
Difficulty: Medium
Feature: Dynamic import
Edition: ES2020
Concept: promise
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: promise.
*/

const pending = import("./support.js");
console.log(pending instanceof Promise);
await pending;
/*
Expected Output:

true
*/
