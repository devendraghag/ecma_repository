/*
Program: 02 - without new
Difficulty: Easy
Feature: Function Constructor
Edition: ES1+
Concept: without new
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: without new.
*/

console.log(Function("n", "return n * 2;")(4));
/*
Expected Output:

8
*/
