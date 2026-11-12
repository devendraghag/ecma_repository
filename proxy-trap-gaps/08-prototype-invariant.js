/*
Program: 08 - prototype invariant
Difficulty: Hard
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: prototype invariant
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: prototype invariant.
*/

const p = new Proxy(
    {},
    {
        getPrototypeOf() {
            return null;
        }
    }
);
Object.preventExtensions(p);
try {
    Object.getPrototypeOf(p);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
