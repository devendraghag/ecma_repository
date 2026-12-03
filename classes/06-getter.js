/*
Program: 06 - getter
Difficulty: Medium
Feature: Classes and Class Expressions
Edition: ES2015
Concept: getter
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: getter.
*/

class Box {
    constructor(n) {
        this.n = n;
    }
    get doubled() {
        return this.n * 2;
    }
}
console.log(new Box(3).doubled);
/*
Expected Output:

6
*/
