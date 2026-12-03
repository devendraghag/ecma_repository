/*
Program: 06 - private accessors
Difficulty: Medium
Feature: Public and Private Class Fields
Edition: ES2022
Concept: private accessors
What you will learn:
Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks. Focus: private accessors.
*/

class Counter {
    #n = 0;
    get #value() {
        return this.#n;
    }
    set #value(n) {
        this.#n = n;
    }
    run() {
        this.#value = 5;
        return this.#value;
    }
}
console.log(new Counter().run());
/*
Expected Output:

5
*/
