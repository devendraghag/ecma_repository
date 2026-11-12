/*
Program: 07 - static initialization order
Difficulty: Hard
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: static initialization order
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: static initialization order.
*/

const log = [];
class Base {
    static base = (log.push("base"), 1);
}
class Child extends Base {
    static child = (log.push("child"), 2);
}
console.log(log.join(","));
/*
Expected Output:

base,child
*/
