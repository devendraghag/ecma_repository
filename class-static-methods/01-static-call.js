/*
Program: 01 - static call
Difficulty: Easy
Feature: Static Methods
Edition: ES2015
Concept: static call
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: static call.
*/

class Calc {
    static add(a, b) {
        return a + b;
    }
}
console.log(Calc.add(2, 3));
/*
Expected Output:

5
*/
