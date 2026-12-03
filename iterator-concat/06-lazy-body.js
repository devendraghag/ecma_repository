/*
Program: 06 - lazy body
Difficulty: Medium
Feature: Iterator concat
Edition: ES2026
Concept: lazy body
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: lazy body.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    let started = false;
    function* gen() {
        started = true;
        yield 1;
    }
    const it = Iterator.concat(gen());
    console.log(started);
    console.log(it.next().value, started);
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

false
1 true

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
