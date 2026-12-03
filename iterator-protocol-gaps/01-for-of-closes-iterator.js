/*
Program: 01 - for of closes iterator
Difficulty: Easy
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: for of closes iterator
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: for of closes iterator.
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
for (const value of source) {
    console.log(value);
    break;
}
/*
Expected Output:

1
closed
*/
