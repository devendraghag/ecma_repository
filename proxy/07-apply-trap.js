/*
Program: 07 - apply trap
Difficulty: Hard
Feature: Proxy
Edition: ES2015
Concept: apply trap
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: apply trap.
*/

const f = new Proxy((a, b) => a + b, {
    apply(t, receiver, args) {
        return Reflect.apply(t, receiver, args) * 2;
    }
});
console.log(f(2, 3));
/*
Expected Output:

10
*/
