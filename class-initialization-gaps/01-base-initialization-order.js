/*
Program: 01 - base initialization order
Difficulty: Easy
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: base initialization order
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: base initialization order.
*/

const log = [];
class Base {
    field = (log.push("base field"), 1);
    constructor() {
        log.push("base constructor");
    }
}
new Base();
console.log(log.join(","));
/*
Expected Output:

base field,base constructor
*/
