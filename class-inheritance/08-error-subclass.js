/*
Program: 08 - error subclass
Difficulty: Hard
Feature: Class Inheritance
Edition: ES2015
Concept: error subclass
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: error subclass.
*/

class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
console.log(new ValidationError("bad").name);
/*
Expected Output:

ValidationError
*/
