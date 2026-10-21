/*
Program: 09 - super before this
Difficulty: Hard
Feature: Class Inheritance
Edition: ES2015
Concept: super before this
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: super before this.
*/

class A {}
class B extends A {
    constructor() {
        this.x = 1;
        super();
    }
}
try {
    new B();
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
