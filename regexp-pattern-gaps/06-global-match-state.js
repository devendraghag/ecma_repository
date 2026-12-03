/*
Program: 06 - global match state
Difficulty: Medium
Feature: Regular Expression Pattern Edge Cases
Edition: ES3+
Concept: global match state
What you will learn:
Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods. Focus: global match state.
*/

const re = /a/g;
console.log("aba".match(re).join(","));
/*
Expected Output:

a,a
*/
