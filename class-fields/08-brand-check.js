/*
Program: 08 - brand check
Difficulty: Hard
Feature: Public and Private Class Fields
Edition: ES2022
Concept: brand check
What you will learn:
Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks. Focus: brand check.
*/

class Counter {
    #n = 0;
    static has(x) {
        return #n in x;
    }
}
console.log(Counter.has(new Counter()), Counter.has({}));
/*
Expected Output:

true false
*/
