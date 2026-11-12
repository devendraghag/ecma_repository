/*
Program: 01 - defineProperty trap
Difficulty: Easy
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: defineProperty trap
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: defineProperty trap.
*/

const p = new Proxy(
    {},
    {
        defineProperty(t, k, d) {
            console.log(String(k), d.value);
            return Reflect.defineProperty(t, k, d);
        }
    }
);
p.id = 7;
/*
Expected Output:

id 7
*/
