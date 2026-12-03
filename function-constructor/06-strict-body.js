/*
Program: 06 - strict body
Difficulty: Medium
Feature: Function Constructor
Edition: ES1+
Concept: strict body
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: strict body.
*/

console.log(new Function('"use strict"; return this;')());
/*
Expected Output:

undefined
*/
