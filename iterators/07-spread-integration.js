/*
Program: 07 — spread consumes iterable
Difficulty: Medium-Hard
Feature: Iterators
Concept: spread consumes iterable
What you will learn:
How to use Iterators for this specific use case.
*/

const iterable = {
    *[Symbol.iterator]() {
        yield "A";
        yield "B";
    }
};
console.log([...iterable].join(","));

/*
Expected Output:

A,B
*/
