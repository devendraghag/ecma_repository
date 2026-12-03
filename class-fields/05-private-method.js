/*
Program: 05 - private method
Difficulty: Medium
Feature: Public and Private Class Fields
Edition: ES2022
Concept: private method
What you will learn:
Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks. Focus: private method.
*/

class Counter {
    #double(n) {
        return n * 2;
    }
    read() {
        return this.#double(4);
    }
}
console.log(new Counter().read());
/*
Expected Output:

8
*/
