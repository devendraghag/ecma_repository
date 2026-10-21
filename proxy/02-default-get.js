/*
Program: 02 - default get
Difficulty: Easy
Feature: Proxy
Edition: ES2015
Concept: default get
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: default get.
*/

const x = new Proxy(
    {},
    {
        get(t, k) {
            return k in t ? t[k] : "missing";
        }
    }
);
console.log(x.name);
/*
Expected Output:

missing
*/
