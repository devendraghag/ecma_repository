/*
Program: 07 - indexes
Difficulty: Hard
Feature: Array reduceRight
Edition: ES5
Concept: indexes
What you will learn:
Accumulate from right to left and handle empty or sparse inputs. Focus: indexes.
*/

const out = [];
[10, 20, 30].reduceRight((a, b, i) => {
    out.push(i);
    return a + b;
}, 0);
console.log(out.join(","));
/*
Expected Output:

2,1,0
*/
