/*
Program: 09 - polymorphic factory
Difficulty: Hard
Feature: Static Methods
Edition: ES2015
Concept: polymorphic factory
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: polymorphic factory.
*/

class A {
    static create() {
        return new this();
    }
}
class B extends A {}
console.log(B.create() instanceof B);
/*
Expected Output:

true
*/
