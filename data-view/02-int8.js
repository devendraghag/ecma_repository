/*
Program: 02 - int8
Difficulty: Easy
Feature: DataView
Edition: ES2015
Concept: int8
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: int8.
*/

const d = new DataView(new ArrayBuffer(1));
d.setInt8(0, -1);
console.log(d.getInt8(0));
/*
Expected Output:

-1
*/
