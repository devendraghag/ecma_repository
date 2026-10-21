/*
Program: 09 - strict methods
Difficulty: Hard
Feature: Classes and Class Expressions
Edition: ES2015
Concept: strict methods
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: strict methods.
*/

class Item {
    read() {
        return this;
    }
}
const f = new Item().read;
console.log(f());
/*
Expected Output:

undefined
*/
