/*
Program: 08 - throw method forwarding
Difficulty: Hard
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: throw method forwarding
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: throw method forwarding.
*/

function* values() {
    try {
        yield 1;
    } catch (e) {
        yield e.message;
    }
}
const it = values();
it.next();
console.log(it.throw(new Error("sent")).value);
/*
Expected Output:

sent
*/
