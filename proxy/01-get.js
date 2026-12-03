/*
Program: 01 - get
Difficulty: Easy
Feature: Proxy
Edition: ES2015
Concept: get
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: get.
*/

const x = new Proxy(
    { value: 1 },
    {
        get(target, key) {
            return Reflect.get(target, key);
        }
    }
);
console.log(x.value);
/*
Expected Output:

1
*/
