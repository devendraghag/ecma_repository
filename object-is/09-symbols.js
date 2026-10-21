/*
Program: 09 - symbols
Difficulty: Hard
Feature: Object is
Edition: ES2015
Concept: symbols
What you will learn:
Compare SameValue equality with strict equality. Focus: symbols.
*/

const s = Symbol();
console.log(Object.is(s, s), Object.is(Symbol(), Symbol()));
/*
Expected Output:

true false
*/
