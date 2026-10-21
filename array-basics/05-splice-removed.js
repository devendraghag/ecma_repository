/*
Program: 05 - splice removed
Difficulty: Medium
Feature: Array Basics
Edition: ES1+
Concept: splice removed
What you will learn:
Compare mutable stack/queue methods, slices, sorting, and sparse slots. Focus: splice removed.
*/

const a = [1, 2, 3];
console.log(a.splice(1, 1, 9).join(","), a.join(","));
/*
Expected Output:

2 1,9,3
*/
