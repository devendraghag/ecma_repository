/*
Program: 07 - invalid offset
Difficulty: Hard
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: invalid offset
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: invalid offset.
*/

try {
    new DataView(new ArrayBuffer(4), 5);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

RangeError
*/
