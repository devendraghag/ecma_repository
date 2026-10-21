/*
Program: 07 - array subclass
Difficulty: Hard
Feature: Class Inheritance
Edition: ES2015
Concept: array subclass
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: array subclass.
*/

class List extends Array {
    total() {
        return this.reduce((a, b) => a + b, 0);
    }
}
console.log(new List(1, 2, 3).total());
/*
Expected Output:

6
*/
