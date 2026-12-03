/*
Program: 06 - invalid range
Difficulty: Medium
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: invalid range
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: invalid range.
*/

try {
    new DataView(new ArrayBuffer(4), 3, 2);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

RangeError
*/
