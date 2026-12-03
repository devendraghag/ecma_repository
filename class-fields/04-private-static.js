/*
Program: 04 - private static
Difficulty: Medium
Feature: Public and Private Class Fields
Edition: ES2022
Concept: private static
What you will learn:
Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks. Focus: private static.
*/

class Counter {
    static #value = 9;
    static read() {
        return this.#value;
    }
}
console.log(Counter.read());
/*
Expected Output:

9
*/
