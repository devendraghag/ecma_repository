/*
Program: 02 - partial arguments
Difficulty: Easy
Feature: Function bind
Edition: ES5
Concept: partial arguments
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: partial arguments.
*/

function add(a, b) {
    return a + b;
}
const addTen = add.bind(null, 10);
console.log(addTen(5));
/*
Expected Output:

15
*/
