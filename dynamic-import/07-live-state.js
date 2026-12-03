/*
Program: 07 - live state
Difficulty: Hard
Feature: Dynamic import
Edition: ES2020
Concept: live state
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: live state.
*/

const m = await import("./support.js");
console.log(m.count);
m.increment();
console.log(m.count);
/*
Expected Output:

0
1
*/
