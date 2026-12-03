/*
Program: 08 - Closures read current bindings
Difficulty: Hard
Feature: Lexical Scope
Concept: Closures read current bindings
What you will learn:
A closure reads a binding rather than a frozen snapshot of its value.
*/

function createCounter() {
    let count = 0;
    return {
        increment() {
            count += 1;
        },
        read() {
            return count;
        }
    };
}
const counter = createCounter();
console.log(counter.read());
counter.increment();
counter.increment();
console.log(counter.read());

/*
Expected Output:

0
2
*/
