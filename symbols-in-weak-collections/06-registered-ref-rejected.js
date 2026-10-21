/*
Program: 06 - registered ref rejected
Difficulty: Medium
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: registered ref rejected
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: registered ref rejected.
*/

try {
    new WeakRef(Symbol.for("id"));
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
