/*
Program: 01 — object parameter destructuring
Difficulty: Easy
Feature: Parameter Destructuring
Concept: object parameter destructuring
What you will learn:
How to use Parameter Destructuring for this use case.
*/

function greet({ name }) {
    console.log(name);
}
greet({ name: "A" });

/*
Expected Output:

A
*/
