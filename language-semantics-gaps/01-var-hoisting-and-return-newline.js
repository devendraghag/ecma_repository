/*
Program: 01 - var hoisting and return newline
Difficulty: Easy
Feature: Language Semantics Edge Cases
Edition: ES1+
Concept: var hoisting and return newline
What you will learn:
Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage. Focus: var hoisting and return newline.
*/

function read() {
    console.log(value);
    var value = 3;
}
const result = new Function("return\n 7")();
read();
console.log(result);
/*
Expected Output:

undefined
undefined
*/
