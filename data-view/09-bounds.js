/*
Program: 09 - bounds
Difficulty: Hard
Feature: DataView
Edition: ES2015
Concept: bounds
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: bounds.
*/

try {
    new DataView(new ArrayBuffer(1)).getUint16(0);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

RangeError
*/
