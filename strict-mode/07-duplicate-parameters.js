/*
Program: 07 - duplicate parameters
Difficulty: Hard
Feature: Strict Mode
Edition: ES5
Concept: duplicate parameters
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: duplicate parameters.
*/

try {
    new Function("a", "a", '"use strict"; return a;');
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
