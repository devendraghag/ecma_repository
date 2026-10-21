/*
Program: 02 - invalid hex
Difficulty: Easy
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: invalid hex
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: invalid hex.
*/

function tag(s) {
    console.log(s[0] === undefined, s.raw[0]);
}
tag`\xZ`;
/*
Expected Output:

true \xZ
*/
