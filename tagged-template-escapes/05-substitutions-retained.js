/*
Program: 05 - substitutions retained
Difficulty: Medium
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: substitutions retained
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: substitutions retained.
*/

function tag(s, v) {
    console.log(s[0] === undefined, v);
}
tag`\unicode${7}`;
/*
Expected Output:

true 7
*/
