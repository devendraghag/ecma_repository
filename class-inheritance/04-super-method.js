/*
Program: 04 - super method
Difficulty: Medium
Feature: Class Inheritance
Edition: ES2015
Concept: super method
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: super method.
*/

class A {
    read() {
        return 1;
    }
}
class B extends A {
    read() {
        return super.read() + 1;
    }
}
console.log(new B().read());
/*
Expected Output:

2
*/
