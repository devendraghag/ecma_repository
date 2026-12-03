/*
Program: 03 - length
Difficulty: Easy
Feature: Function Constructor
Edition: ES1+
Concept: length
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: length.
*/

console.log(new Function("a", "b", "return a + b;").length);
/*
Expected Output:

2
*/
