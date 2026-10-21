/*
Program: 05 - override
Difficulty: Medium
Feature: Static Methods
Edition: ES2015
Concept: override
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: override.
*/

class A {
    static value() {
        return 1;
    }
}
class B extends A {
    static value() {
        return super.value() + 1;
    }
}
console.log(B.value());
/*
Expected Output:

2
*/
