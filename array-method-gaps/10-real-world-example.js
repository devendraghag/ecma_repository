/*
Program: 10 - typed array reverse and string conversion
Difficulty: Real-world / Interview
Feature: Array and Typed Array Method Gaps
Edition: ES5–ES2026
Concept: typed array reverse and string conversion
What you will learn:
Demonstrate the remaining Array string conversions and important TypedArray methods that were missing dedicated examples. Focus: typed array reverse and string conversion.
*/

const a = new Uint8Array([3, 1, 2]);
console.log(
    a.sort().join(","),
    a.reverse().join(","),
    a.toString(),
    a.toLocaleString("en-US")
);
/*
Expected Output:

1,2,3 3,2,1 3,2,1 3,2,1
*/
