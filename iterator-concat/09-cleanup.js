/*
Program: 09 - cleanup
Difficulty: Hard
Feature: Iterator concat
Edition: ES2026
Concept: cleanup
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: cleanup.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    function* gen() {
        try {
            yield 1;
            yield 2;
        } finally {
            console.log("closed");
        }
    }
    for (const n of Iterator.concat(gen(), [3])) {
        console.log(n);
        break;
    }
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

1
closed

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
