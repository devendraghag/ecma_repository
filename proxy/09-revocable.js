/*
Program: 09 - revocable
Difficulty: Hard
Feature: Proxy
Edition: ES2015
Concept: revocable
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: revocable.
*/

const { proxy, revoke } = Proxy.revocable({ a: 1 }, {});
console.log(proxy.a);
revoke();
try {
    console.log(proxy.a);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

1
TypeError
*/
