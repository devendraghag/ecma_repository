/*
Program: 03 - getPrototypeOf trap
Difficulty: Easy
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: getPrototypeOf trap
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: getPrototypeOf trap.
*/

const p = new Proxy(
    {},
    {
        getPrototypeOf() {
            return null;
        }
    }
);
console.log(Object.getPrototypeOf(p));
/*
Expected Output:

null
*/
