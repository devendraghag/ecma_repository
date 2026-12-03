/*
Program: 05 - isExtensible trap
Difficulty: Medium
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: isExtensible trap
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: isExtensible trap.
*/

const target = {};
const p = new Proxy(target, {
    isExtensible(t) {
        console.log("checked");
        return Reflect.isExtensible(t);
    }
});
console.log(Object.isExtensible(p));
/*
Expected Output:

checked
true
*/
