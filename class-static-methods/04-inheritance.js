/*
Program: 04 - inheritance
Difficulty: Medium
Feature: Static Methods
Edition: ES2015
Concept: inheritance
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: inheritance.
*/

class A {
    static value() {
        return 7;
    }
}
class B extends A {}
console.log(B.value());
/*
Expected Output:

7
*/
