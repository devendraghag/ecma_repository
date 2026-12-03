/*
Program: 09 - private static brand
Difficulty: Hard
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: private static brand
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: private static brand.
*/

class Box {
    static #value = 7;
    static read(other) {
        return other.#value;
    }
}
try {
    Box.read({});
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
