/*
Program: 03 — method this binding
Difficulty: Easy
Feature: Method Shorthand
Concept: method this binding
What you will learn:
How to use Method Shorthand for this use case.
*/

const user = {
    name: "A",
    greet() {
        return this.name;
    }
};
console.log(user.greet());

/*
Expected Output:

A
*/
