/*
Program: 02 - not on instance
Difficulty: Easy
Feature: Static Methods
Edition: ES2015
Concept: not on instance
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: not on instance.
*/

class Calc {
    static add() {}
}
console.log(typeof new Calc().add);
/*
Expected Output:

undefined
*/
