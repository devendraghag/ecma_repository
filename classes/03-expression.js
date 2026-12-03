/*
Program: 03 - expression
Difficulty: Easy
Feature: Classes and Class Expressions
Edition: ES2015
Concept: expression
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: expression.
*/

const User = class {
    constructor() {
        this.role = "USER";
    }
};
console.log(new User().role);
/*
Expected Output:

USER
*/
