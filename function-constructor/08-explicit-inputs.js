/*
Program: 08 - explicit inputs
Difficulty: Hard
Feature: Function Constructor
Edition: ES1+
Concept: explicit inputs
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: explicit inputs.
*/

console.log(new Function("price", "qty", "return price * qty;")(100, 3));
/*
Expected Output:

300
*/
