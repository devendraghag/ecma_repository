/*
Program: 04 - private field brand check
Difficulty: Medium
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: private field brand check
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: private field brand check.
*/

class Box {
    #value = 7;
    read(other) {
        return other.#value;
    }
}
const a = new Box();
try {
    a.read({});
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
