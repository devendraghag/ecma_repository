/*
Program: 10 - bound field callback
Difficulty: Real-world / Interview
Feature: Public and Private Class Fields
Edition: ES2022
Concept: bound field callback
What you will learn:
Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks. Focus: bound field callback.
*/

class Order {
    prefix = "ORD";
    format = (id) => this.prefix + "-" + id;
}
const f = new Order().format;
console.log(f(42));
/*
Expected Output:

ORD-42
*/
