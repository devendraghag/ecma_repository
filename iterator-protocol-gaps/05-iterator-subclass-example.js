/*
Program: 05 - Iterator subclass example
Difficulty: Medium
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: Iterator subclass example
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: Iterator subclass example.
*/

console.log(
    typeof Iterator === "function"
        ? new (class Count extends Iterator {
              constructor() {
                  super();
                  this.value = 0;
              }
              next() {
                  return this.value < 2
                      ? { value: ++this.value, done: false }
                      : { done: true };
              }
          })()
              .toArray()
              .join(",")
        : "SKIP: Iterator subclass unsupported"
);
/*
Expected Output:

1,2
*/
