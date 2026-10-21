/*
Program: 10 - validation utility
Difficulty: Real-world / Interview
Feature: Static Methods
Edition: ES2015
Concept: validation utility
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: validation utility.
*/

class Order {
    static isValid(x) {
        return Number.isFinite(x.total) && x.total >= 0;
    }
}
console.log(Order.isValid({ total: 100 }));
/*
Expected Output:

true
*/
