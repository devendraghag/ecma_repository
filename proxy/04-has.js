/*
Program: 04 - has
Difficulty: Medium
Feature: Proxy
Edition: ES2015
Concept: has
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: has.
*/

const x = new Proxy(
    { secret: 1 },
    {
        has(t, k) {
            return k !== "secret" && Reflect.has(t, k);
        }
    }
);
console.log("secret" in x);
/*
Expected Output:

false
*/
