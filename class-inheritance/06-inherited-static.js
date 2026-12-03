/*
Program: 06 - inherited static
Difficulty: Medium
Feature: Class Inheritance
Edition: ES2015
Concept: inherited static
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: inherited static.
*/

class A {
    static read() {
        return 7;
    }
}
class B extends A {}
console.log(B.read());
/*
Expected Output:

7
*/
