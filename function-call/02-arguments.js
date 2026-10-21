/*
Program: 02 - arguments
Difficulty: Easy
Feature: Function call
Edition: ES3
Concept: arguments
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: arguments.
*/

function add(a, b) {
    return this.base + a + b;
}
console.log(add.call({ base: 10 }, 2, 3));
/*
Expected Output:

15
*/
