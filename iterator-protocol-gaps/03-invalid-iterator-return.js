/*
Program: 03 - invalid iterator return
Difficulty: Easy
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: invalid iterator return
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: invalid iterator return.
*/

const source = {
    [Symbol.iterator]() {
        return {
            next() {
                return { value: 1, done: false };
            },
            return() {
                return 1;
            }
        };
    }
};
try {
    for (const value of source) break;
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
