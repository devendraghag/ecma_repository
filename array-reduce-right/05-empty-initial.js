/*
Program: 05 - empty initial
Difficulty: Medium
Feature: Array reduceRight
Edition: ES5
Concept: empty initial
What you will learn:
Accumulate from right to left and handle empty or sparse inputs. Focus: empty initial.
*/

console.log([].reduceRight((a, b) => a + b, 0));
/*
Expected Output:

0
*/
