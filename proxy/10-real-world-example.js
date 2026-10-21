/*
Program: 10 - read audit
Difficulty: Real-world / Interview
Feature: Proxy
Edition: ES2015
Concept: read audit
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: read audit.
*/

const keys = [];
const x = new Proxy(
    { total: 250 },
    {
        get(t, k, receiver) {
            keys.push(k);
            return Reflect.get(t, k, receiver);
        }
    }
);
console.log(x.total, keys.join(","));
/*
Expected Output:

250 total
*/
