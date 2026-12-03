/*
Program: 04 - setPrototypeOf trap
Difficulty: Medium
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: setPrototypeOf trap
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: setPrototypeOf trap.
*/

const p = new Proxy(
    {},
    {
        setPrototypeOf() {
            console.log("blocked");
            return false;
        }
    }
);
console.log(Reflect.setPrototypeOf(p, null));
/*
Expected Output:

blocked
false
*/
