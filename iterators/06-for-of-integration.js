/*
Program: 06 — for-of consumes iterable
Difficulty: Medium
Feature: Iterators
Concept: for-of consumes iterable
What you will learn:
How to use Iterators for this specific use case.
*/

const values = {
    *[Symbol.iterator]() {
        yield 2;
        yield 4;
        yield 6;
    }
};
for (const v of values) console.log(v);

/*
Expected Output:

2
4
6
*/
