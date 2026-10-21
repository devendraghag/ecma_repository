/*
Program: 04 - raw newline
Difficulty: Medium
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: raw newline
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: raw newline.
*/

function tag(s) {
    console.log(s[0].length, s.raw[0].length);
}
tag`\n`;
/*
Expected Output:

1 2
*/
