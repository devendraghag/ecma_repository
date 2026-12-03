/*
Program: 10 - construct
Difficulty: Real-world / Interview
Feature: Reflect
Edition: ES2015
Concept: construct
What you will learn:
Use explicit reflection operations with predictable return values. Focus: construct.
*/

class User {
    constructor(name) {
        this.name = name;
    }
}
console.log(Reflect.construct(User, ["Asha"]).name);
/*
Expected Output:

Asha
*/
