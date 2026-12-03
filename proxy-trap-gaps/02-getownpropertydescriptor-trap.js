/*
Program: 02 - getOwnPropertyDescriptor trap
Difficulty: Easy
Feature: Remaining Proxy Traps
Edition: ES2015
Concept: getOwnPropertyDescriptor trap
What you will learn:
Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility. Focus: getOwnPropertyDescriptor trap.
*/

const p = new Proxy(
    { id: 7 },
    {
        getOwnPropertyDescriptor(t, k) {
            console.log(String(k));
            return Reflect.getOwnPropertyDescriptor(t, k);
        }
    }
);
console.log(Object.getOwnPropertyDescriptor(p, "id").value);
/*
Expected Output:

id
7
*/
