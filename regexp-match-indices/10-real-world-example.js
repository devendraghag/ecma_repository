/*
Program: 10 - extract record
Difficulty: Real-world / Interview
Feature: RegExp Match Indices
Edition: ES2022
Concept: extract record
What you will learn:
Read start/end offsets for complete matches and capture groups with d. Focus: extract record.
*/

const text = "ORD-42";
const m = /(?<id>\d+)/d.exec(text);
const [start, end] = m.indices.groups.id;
console.log(text.slice(start, end));
/*
Expected Output:

42
*/
