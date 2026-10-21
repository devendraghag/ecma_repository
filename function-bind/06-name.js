/*
Program: 06 - name
Difficulty: Medium
Feature: Function bind
Edition: ES5
Concept: name
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: name.
*/

function greet() {}
console.log(greet.bind(null).name);
/*
Expected Output:

bound greet
*/
