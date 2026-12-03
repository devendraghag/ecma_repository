/*
Program: 03 - strict non-simple parameters
Difficulty: Easy
Feature: Language Semantics Edge Cases
Edition: ES1+
Concept: strict non-simple parameters
What you will learn:
Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage. Focus: strict non-simple parameters.
*/

try {
    new Function("a = 1", '"use strict"; return a;');
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
