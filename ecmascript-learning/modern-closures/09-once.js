/*
Program: 09 — run-once closure
Difficulty: Hard
Feature: Closures with Modern ES Syntax
Concept: run-once closure
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

function once(fn) {
    let done = false;
    return () => (done ? "skip" : ((done = true), fn()));
}
const f = once(() => "run");
console.log(f(), f());

/*
Expected Output:

run skip
*/
