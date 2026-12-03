/*
Program: 08 - alignment failure
Difficulty: Hard
Feature: ArrayBuffer
Edition: ES2015
Concept: alignment failure
What you will learn:
Separate raw binary storage from numeric views and inspect sharing and copies. Focus: alignment failure.
*/

try {
    new Int16Array(new ArrayBuffer(4), 1);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

RangeError
*/
