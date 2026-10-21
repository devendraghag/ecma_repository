/*
Program: 02 - super constructor
Difficulty: Easy
Feature: Class Inheritance
Edition: ES2015
Concept: super constructor
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: super constructor.
*/

class User {
    constructor(name) {
        this.name = name;
    }
}
class Admin extends User {
    constructor(name) {
        super(name);
        this.role = "ADMIN";
    }
}
console.log(new Admin("Asha").name);
/*
Expected Output:

Asha
*/
