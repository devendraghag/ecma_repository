/*
Program: 03 - override
Difficulty: Easy
Feature: Class Inheritance
Edition: ES2015
Concept: override
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: override.
*/

class A {
    read() {
        return 1;
    }
}
class B extends A {
    read() {
        return 2;
    }
}
console.log(new B().read());
/*
Expected Output:

2
*/
