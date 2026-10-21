/*
Program: 08 - tag result arbitrary
Difficulty: Hard
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: tag result arbitrary
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: tag result arbitrary.
*/

function tag(s) {
    return { raw: s.raw[0] };
}
console.log(tag`\unicode`.raw);
/*
Expected Output:

\unicode
*/
