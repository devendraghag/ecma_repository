/*
Program: 01 - invalid unicode
Difficulty: Easy
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: invalid unicode
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: invalid unicode.
*/

function tag(s) {
    console.log(s[0] === undefined, s.raw[0]);
}
tag`\unicode`;
/*
Expected Output:

true \unicode
*/
