/*
Program: 09 - registry target
Difficulty: Hard
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: registry target
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: registry target.
*/

const s = Symbol("target"),
    token = {};
const r = new FinalizationRegistry(() => {});
r.register(s, "held", token);
console.log(r.unregister(token));
/*
Expected Output:

true
*/
