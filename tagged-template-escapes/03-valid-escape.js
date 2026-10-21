/*
Program: 03 - valid escape
Difficulty: Easy
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: valid escape
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: valid escape.
*/

function tag(s) {
    console.log(s[0] === "A", s.raw[0]);
}
tag`\u0041`;
/*
Expected Output:

true \u0041
*/
