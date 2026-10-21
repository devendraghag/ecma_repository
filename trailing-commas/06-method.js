/*
Program: 06 - method
Difficulty: Medium
Feature: Trailing Commas
Edition: ES2017
Concept: method
What you will learn:
Use trailing commas in parameters and calls without introducing extra arguments. Focus: method.
*/

const x = {
    add(a, b,) {
        return a + b;
    }
};
console.log(x.add(2, 3));
/*
Expected Output:

5
*/
