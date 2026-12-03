/*
Program: 02 — expression key
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Computed Property Names
Concept: expression key
What you will learn:
How to use Computed Property Names for this use case.
*/

const prefix="user"; const obj={[`${prefix}Id`]:1}; console.log(obj.userId);

/*
Expected Output:

1
*/
