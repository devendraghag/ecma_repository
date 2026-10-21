/*
Program: 05 - registered set rejected
Difficulty: Medium
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: registered set rejected
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: registered set rejected.
*/

try {
    new WeakSet([Symbol.for("id")]);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
