/*
Program: 06 - ownKeys
Difficulty: Medium
Feature: Proxy
Edition: ES2015
Concept: ownKeys
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: ownKeys.
*/

const x = new Proxy(
    { a: 1, b: 2 },
    {
        ownKeys(t) {
            return Reflect.ownKeys(t).reverse();
        }
    }
);
console.log(Object.keys(x).join(","));
/*
Expected Output:

b,a
*/
