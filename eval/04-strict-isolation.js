/*
Program: 04 - strict isolation
Difficulty: Medium
Feature: Direct and Indirect eval
Edition: ES1+
Concept: strict isolation
What you will learn:
Evaluate trusted literals while comparing lexical scope with global evaluation. Focus: strict isolation.
*/

function f() {
    "use strict";
    eval("var isolated = 1");
    return typeof isolated;
}
console.log(f());
/*
Expected Output:

undefined
*/
