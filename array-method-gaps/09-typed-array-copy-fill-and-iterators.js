/*
Program: 09 - typed array copy fill and iterators
Difficulty: Hard
Feature: Array and Typed Array Method Gaps
Edition: ES5–ES2026
Concept: typed array copy fill and iterators
What you will learn:
Demonstrate the remaining Array string conversions and important TypedArray methods that were missing dedicated examples. Focus: typed array copy fill and iterators.
*/

const a = new Uint8Array([1, 2, 3]);
a.copyWithin(1, 0, 2);
const b = new Uint8Array([1, 2, 3]).fill(9, 1);
const c = new Uint8Array([4, 5]);
console.log(
    a.join(","),
    b.join(","),
    [...c.keys()].join(","),
    [...c.entries()].map((pair) => pair.join(":")).join(","),
    [...c.values()].join(",")
);
/*
Expected Output:

1,1,2 1,9,9 0,1 0:4,1:5 4,5
*/
