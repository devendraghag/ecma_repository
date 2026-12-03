/*
Program: 02 - method
Difficulty: Easy
Feature: Classes and Class Expressions
Edition: ES2015
Concept: method
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: method.
*/

class Counter {
    constructor() {
        this.value = 0;
    }
    inc() {
        return ++this.value;
    }
}
console.log(new Counter().inc());
/*
Expected Output:

1
*/
