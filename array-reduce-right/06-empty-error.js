/*
Program: 06 - empty error
Difficulty: Medium
Feature: Array reduceRight
Edition: ES5
Concept: empty error
What you will learn:
Accumulate from right to left and handle empty or sparse inputs. Focus: empty error.
*/

try {
    [].reduceRight((a, b) => a + b);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
