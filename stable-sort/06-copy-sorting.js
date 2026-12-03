/*
Program: 06 - copy sorting
Difficulty: Medium
Feature: Stable Sorting
Edition: ES2019
Concept: copy sorting
What you will learn:
Preserve input order among records that compare equally. Focus: copy sorting.
*/

const a = [2, 1];
const b = [...a].sort();
console.log(a.join(","), b.join(","));
/*
Expected Output:

2,1 1,2
*/
