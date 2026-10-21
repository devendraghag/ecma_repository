/*
Program: 05 - delete
Difficulty: Medium
Feature: Proxy
Edition: ES2015
Concept: delete
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: delete.
*/

const x = new Proxy(
    { a: 1 },
    {
        deleteProperty(t, k) {
            return Reflect.deleteProperty(t, k);
        }
    }
);
console.log(delete x.a, Object.keys(x).length);
/*
Expected Output:

true 0
*/
