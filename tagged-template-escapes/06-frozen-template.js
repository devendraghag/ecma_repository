/*
Program: 06 - frozen template
Difficulty: Medium
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: frozen template
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: frozen template.
*/

function tag(s) {
    console.log(Object.isFrozen(s), Object.isFrozen(s.raw));
}
tag`hello`;
/*
Expected Output:

true true
*/
