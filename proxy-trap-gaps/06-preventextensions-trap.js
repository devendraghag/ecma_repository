/*
Program: 06 - preventExtensions trap
Difficulty: Medium
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: preventExtensions trap
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: preventExtensions trap.
*/

const p = new Proxy(
    {},
    {
        preventExtensions(t) {
            console.log("sealed");
            return Reflect.preventExtensions(t);
        }
    }
);
console.log(Object.preventExtensions(p) === p);
/*
Expected Output:

sealed
true
*/
