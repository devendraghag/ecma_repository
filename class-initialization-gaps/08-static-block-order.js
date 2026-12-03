/*
Program: 08 - static block order
Difficulty: Hard
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: static block order
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: static block order.
*/

const log = [];
class Item {
    static first = (log.push("field"), 1);
    static {
        log.push("block");
    }
    static second = (log.push("second"), 2);
}
console.log(log.join(","));
/*
Expected Output:

field,block,second
*/
