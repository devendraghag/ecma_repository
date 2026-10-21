/*
Program: 02 - direction
Difficulty: Easy
Feature: Array reduceRight
Edition: ES5
Concept: direction
What you will learn:
Accumulate from right to left and handle empty or sparse inputs. Focus: direction.
*/

console.log(["A", "B", "C"].reduceRight((a, b) => a + b, ""));
/*
Expected Output:

CBA
*/
