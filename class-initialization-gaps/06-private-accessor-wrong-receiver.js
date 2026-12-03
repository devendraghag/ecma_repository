/*
Program: 06 - private accessor wrong receiver
Difficulty: Medium
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: private accessor wrong receiver
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: private accessor wrong receiver.
*/

class Box {
    get #value() {
        return 7;
    }
    read(other) {
        return other.#value;
    }
}
try {
    new Box().read({});
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
