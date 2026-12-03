/*
Program: 07 - descriptor
Difficulty: Hard
Feature: Getters and Setters
Edition: ES5
Concept: descriptor
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: descriptor.
*/

const x = {
    get value() {
        return 7;
    }
};
const d = Object.getOwnPropertyDescriptor(x, "value");
console.log(typeof d.get, d.set);
/*
Expected Output:

function undefined
*/
