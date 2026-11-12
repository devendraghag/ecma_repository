/*
Program: 10 - iterator helper take closes source
Difficulty: Real-world / Interview
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: iterator helper take closes source
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: iterator helper take closes source.
*/

function* values() {
    try {
        yield 1;
        yield 2;
    } finally {
        console.log("cleanup");
    }
}
if (typeof Iterator === "function")
    console.log(Iterator.from(values()).take(1).toArray().join(","));
else console.log("SKIP: Iterator helpers unsupported");
/*
Expected Output:

cleanup
1
*/
