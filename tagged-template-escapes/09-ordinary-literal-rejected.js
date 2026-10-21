/*
Program: 09 - ordinary literal rejected
Difficulty: Hard
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: ordinary literal rejected
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: ordinary literal rejected.
*/

try {
    new Function("return `\\unicode`;");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
