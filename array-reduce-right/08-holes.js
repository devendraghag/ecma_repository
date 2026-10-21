/*
Program: 08 - holes
Difficulty: Hard
Feature: Array reduceRight
Edition: ES5
Concept: holes
What you will learn:
Accumulate from right to left and handle empty or sparse inputs. Focus: holes.
*/

let calls = 0;
[1, , 3].reduceRight((a, b) => {
    calls++;
    return a + b;
}, 0);
console.log(calls);
/*
Expected Output:

2
*/
