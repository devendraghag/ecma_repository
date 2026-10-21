/*
Program: 04 - syntax error
Difficulty: Medium
Feature: JSON parse
Edition: ES5
Concept: syntax error
What you will learn:
Parse structured data and transform or delete values with a reviver. Focus: syntax error.
*/

try {
    JSON.parse("{id:1}");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
