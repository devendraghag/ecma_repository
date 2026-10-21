/*
Program: 03 - WeakRef symbol
Difficulty: Easy
Feature: Symbols in Weak Collections
Edition: ES2023
Concept: WeakRef symbol
What you will learn:
Use non-registered symbols in weak collections and weak references. Focus: WeakRef symbol.
*/

const s = Symbol("id");
console.log(new WeakRef(s).deref() === s);
/*
Expected Output:

true
*/
