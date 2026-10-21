/*
Program: 02 - tolerance
Difficulty: Easy
Feature: Number Behavior
Edition: ES1+
Concept: tolerance
What you will learn:
Explore floating-point precision, special values, safe limits, and integer cents. Focus: tolerance.
*/

console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
/*
Expected Output:

true
*/
