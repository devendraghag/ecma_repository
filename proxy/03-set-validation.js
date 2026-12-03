/*
Program: 03 - set validation
Difficulty: Easy
Feature: Proxy
Edition: ES2015
Concept: set validation
What you will learn:
Intercept object operations while preserving invariants and forwarding with Reflect. Focus: set validation.
*/

const x = new Proxy(
    {},
    {
        set(t, k, v) {
            if (v < 0) throw new RangeError("negative");
            return Reflect.set(t, k, v);
        }
    }
);
try {
    x.age = -1;
} catch (e) {
    console.log(e.message);
}
/*
Expected Output:

negative
*/
