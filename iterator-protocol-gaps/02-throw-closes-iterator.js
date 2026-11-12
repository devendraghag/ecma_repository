/*
Program: 02 - throw closes iterator
Difficulty: Easy
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: throw closes iterator
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: throw closes iterator.
*/

const source = {
    [Symbol.iterator]() {
        return {
            next() {
                return { value: 1, done: false };
            },
            return() {
                console.log("closed");
                return { done: true };
            }
        };
    }
};
try {
    for (const value of source) {
        throw new Error("stop");
    }
} catch (e) {
    console.log(e.message);
}
/*
Expected Output:

closed
stop
*/
