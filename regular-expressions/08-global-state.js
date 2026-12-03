/*
Program: 08 - global state
Difficulty: Hard
Feature: Regular Expressions
Edition: ES3
Concept: global state
What you will learn:
Use matching, groups, assertions, quantifiers, flags, and stateful global searches. Focus: global state.
*/

const p = /a/g;
console.log(p.test("aa"), p.lastIndex);
console.log(p.test("aa"), p.lastIndex);
/*
Expected Output:

true 1
true 2
*/
