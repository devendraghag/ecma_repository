/*
Program: 02 - derived initialization order
Difficulty: Easy
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: derived initialization order
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: derived initialization order.
*/

const log = [];
class Base {
    constructor() {
        log.push("base constructor");
    }
}
class Child extends Base {
    field = (log.push("child field"), 2);
    constructor() {
        log.push("before super");
        super();
        log.push("after super");
    }
}
new Child();
console.log(log.join(","));
/*
Expected Output:

before super,base constructor,child field,after super
*/
