/*
Program: 01 - basic
Difficulty: Easy
Feature: Function Constructor
Edition: ES1+
Concept: basic
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: basic.
*/

const add = new Function("a", "b", "return a + b;");
console.log(add(2, 3));
/*
Expected Output:

5
*/
