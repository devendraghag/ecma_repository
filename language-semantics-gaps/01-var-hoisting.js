/*
Program: 01 - var hoisting
Difficulty: Easy
Feature: Language Semantics Edge Cases
Edition: ES1+
Concept: var hoisting
What you will learn:
Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage. Focus: var hoisting.
*/

function read() {
    console.log(value);
    var value = 3;
}
read();
/*
Expected Output:

undefined
*/
