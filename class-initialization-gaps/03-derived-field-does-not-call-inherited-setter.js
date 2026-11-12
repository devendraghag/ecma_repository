/*
Program: 03 - derived field does not call inherited setter
Difficulty: Easy
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: derived field does not call inherited setter
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: derived field does not call inherited setter.
*/

let calls = 0;
class Base {
    set value(v) {
        calls++;
    }
}
class Child extends Base {
    value = 3;
}
const child = new Child();
console.log(child.value, calls);
/*
Expected Output:

3 0
*/
