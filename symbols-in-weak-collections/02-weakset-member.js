/*
Program: 02 - WeakSet member
Difficulty: Easy
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: WeakSet member
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: WeakSet member.
*/

const s = Symbol("id"),
    set = new WeakSet([s]);
console.log(set.has(s));
/*
Expected Output:

true
*/
