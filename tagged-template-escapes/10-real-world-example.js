/*
Program: 10 - DSL raw preservation
Difficulty: Real-world / Interview
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: DSL raw preservation
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: DSL raw preservation.
*/

function source(s) {
    return s.raw[0];
}
console.log(source`\xZ`);
/*
Expected Output:

\xZ
*/
