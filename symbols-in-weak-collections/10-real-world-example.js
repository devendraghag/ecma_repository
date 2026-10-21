/*
Program: 10 - metadata
Difficulty: Real-world / Interview
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: metadata
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: metadata.
*/

const key = Symbol("session");
const m = new WeakMap([[key, { role: "ADMIN" }]]);
console.log(m.get(key).role);
/*
Expected Output:

ADMIN
*/
