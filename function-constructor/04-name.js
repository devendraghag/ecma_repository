/*
Program: 04 - name
Difficulty: Medium
Feature: Function Constructor
Edition: ES1+
Concept: name
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: name.
*/

console.log(new Function("return 1;").name);
/*
Expected Output:

anonymous
*/
