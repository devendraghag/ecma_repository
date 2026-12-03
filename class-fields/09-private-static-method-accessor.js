/*
Program: 09 - private static method accessor
Difficulty: Hard
Feature: Public and Private Class Fields
Edition: ES2022
Concept: private static method accessor
What you will learn:
Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks. Focus: private static method accessor.
*/

class Counter {
    static #n = 2;
    static #double(n) {
        return n * 2;
    }
    static get #value() {
        return this.#n;
    }
    static set #value(n) {
        this.#n = n;
    }
    static run() {
        this.#value = 3;
        return this.#double(this.#value);
    }
}
console.log(Counter.run());
/*
Expected Output:

6
*/
