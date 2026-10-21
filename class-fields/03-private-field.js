/*
Program: 03 - private field
Difficulty: Easy
Feature: Public and Private Class Fields
Edition: ES2022
Concept: private field
What you will learn:
Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks. Focus: private field.
*/

class Counter {
    #value = 7;
    read() {
        return this.#value;
    }
}
console.log(new Counter().read());
/*
Expected Output:

7
*/
