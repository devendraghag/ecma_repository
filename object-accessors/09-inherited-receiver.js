/*
Program: 09 - inherited receiver
Difficulty: Hard
Feature: Getters and Setters
Edition: ES5
Concept: inherited receiver
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: inherited receiver.
*/

const p = {
    get label() {
        return this.name;
    }
};
const x = Object.create(p);
x.name = "Asha";
console.log(x.label);
/*
Expected Output:

Asha
*/
