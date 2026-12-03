/*
Program: 04 - registered key rejected
Difficulty: Medium
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: registered key rejected
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: registered key rejected.
*/

try {
    new WeakMap([[Symbol.for("id"), 7]]);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
