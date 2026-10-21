/*
Program: 01 - WeakMap key
Difficulty: Easy
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: WeakMap key
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: WeakMap key.
*/

const s = Symbol("id"),
    m = new WeakMap([[s, 7]]);
console.log(m.get(s));
/*
Expected Output:

7
*/
