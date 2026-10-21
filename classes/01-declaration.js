/*
Program: 01 - declaration
Difficulty: Easy
Feature: Classes and Class Expressions
Edition: ES2015
Concept: declaration
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: declaration.
*/

class User {
    constructor(name) {
        this.name = name;
    }
}
console.log(new User("Asha").name);
/*
Expected Output:

Asha
*/
