/*
Program: 08 - construct trap
Difficulty: Hard
Feature: Proxy
Edition: ES2015
Concept: construct trap
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: construct trap.
*/

class Item {
    constructor(n) {
        this.n = n;
    }
}
const P = new Proxy(Item, {
    construct(t, args) {
        return Reflect.construct(t, args);
    }
});
console.log(new P(7).n);
/*
Expected Output:

7
*/
