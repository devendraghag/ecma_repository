/*
Program: 05 - private method wrong receiver
Difficulty: Medium
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: private method wrong receiver
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: private method wrong receiver.
*/

class Box {
    #read() {
        return 1;
    }
    call(other) {
        return other.#read();
    }
}
try {
    new Box().call({});
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
