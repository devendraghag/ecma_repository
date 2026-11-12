/*
Program: 07 - descriptor validation
Difficulty: Hard
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: descriptor validation
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: descriptor validation.
*/

const p = new Proxy(
    {},
    {
        getOwnPropertyDescriptor() {
            return { configurable: false, value: 1 };
        }
    }
);
try {
    Object.getOwnPropertyDescriptor(p, "x");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
