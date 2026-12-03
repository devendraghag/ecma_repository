/*
Program: 09 - shallow slice
Difficulty: Hard
Feature: Array Basics
Edition: ES1+
Concept: shallow slice
What you will learn:
Compare mutable stack/queue methods, slices, sorting, and sparse slots. Focus: shallow slice.
*/

const a = [{ x: 1 }];
const b = a.slice();
b[0].x = 9;
console.log(a[0].x);
/*
Expected Output:

9
*/
