/*
Program: 10 - compose
Difficulty: Real-world / Interview
Feature: Array reduceRight
Edition: ES5
Concept: compose
What you will learn:
Accumulate from right to left and handle empty or sparse inputs. Focus: compose.
*/

console.log([(x) => x * 2, (x) => x + 1].reduceRight((v, f) => f(v), 3));
/*
Expected Output:

8
*/
