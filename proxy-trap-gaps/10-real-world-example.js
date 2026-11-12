/*
Program: 10 - configuration guard
Difficulty: Real-world / Interview
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: configuration guard
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: configuration guard.
*/

const target = Object.preventExtensions({});
const p = new Proxy(target, {
    isExtensible() {
        return true;
    }
});
try {
    Object.isExtensible(p);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
