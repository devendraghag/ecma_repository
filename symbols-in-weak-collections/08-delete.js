/*
Program: 08 - delete
Difficulty: Hard
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: delete
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: delete.
*/

const s = Symbol(),
    m = new WeakMap([[s, 7]]);
console.log(m.delete(s), m.has(s));
/*
Expected Output:

true false
*/
