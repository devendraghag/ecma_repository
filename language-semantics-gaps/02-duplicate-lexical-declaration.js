/*
Program: 02 - duplicate lexical declaration
Difficulty: Easy
Feature: Language Semantics Edge Cases
Edition: ES1+
Concept: duplicate lexical declaration
What you will learn:
Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage. Focus: duplicate lexical declaration.
*/

try {
    new Function("let x; let x;");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
