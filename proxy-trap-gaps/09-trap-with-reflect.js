/*
Program: 09 - trap with Reflect
Difficulty: Hard
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: trap with Reflect
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: trap with Reflect.
*/

const target = { id: 1 };
const p = new Proxy(target, {
    defineProperty(t, k, d) {
        return Reflect.defineProperty(t, k, d);
    }
});
Object.defineProperty(p, "id", { value: 2 });
console.log(target.id);
/*
Expected Output:

2
*/
