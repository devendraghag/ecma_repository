/*
Program: 05 - instanceof chain
Difficulty: Medium
Feature: Class Inheritance
Edition: ES2015
Concept: instanceof chain
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: instanceof chain.
*/

class A {}
class B extends A {}
const x = new B();
console.log(x instanceof A, x instanceof B);
/*
Expected Output:

true true
*/
