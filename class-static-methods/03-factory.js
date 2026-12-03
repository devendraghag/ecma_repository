/*
Program: 03 - factory
Difficulty: Easy
Feature: Static Methods
Edition: ES2015
Concept: factory
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: factory.
*/

class User {
    constructor(name) {
        this.name = name;
    }
    static create(name) {
        return new this(name);
    }
}
console.log(User.create("Asha").name);
/*
Expected Output:

Asha
*/
