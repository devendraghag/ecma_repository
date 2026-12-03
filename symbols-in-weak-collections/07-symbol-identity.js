/*
Program: 07 - symbol identity
Difficulty: Hard
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: symbol identity
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: symbol identity.
*/

const a = Symbol("id"),
    b = Symbol("id");
const m = new WeakMap([[a, 7]]);
console.log(m.has(a), m.has(b));
/*
Expected Output:

true false
*/
