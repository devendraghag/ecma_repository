/*
Program: 07 - length
Difficulty: Hard
Feature: Function bind
Edition: ES5
Concept: length
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: length.
*/

function add(a, b) {}
console.log(add.bind(null, 1).length);
/*
Expected Output:

1
*/
