/*
Program: 09 - groups
Difficulty: Hard
Feature: Array reduceRight
Edition: ES5
Concept: groups
What you will learn:
Accumulate from right to left and handle empty or sparse inputs. Focus: groups.
*/

console.log(
    JSON.stringify(
        [
            [1, 2],
            [3, 4]
        ].reduceRight((a, b) => a.concat(b), [])
    )
);
/*
Expected Output:

[3,4,1,2]
*/
