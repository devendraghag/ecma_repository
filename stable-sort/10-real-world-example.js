/*
Program: 10 - priority queue
Difficulty: Real-world / Interview
Feature: Stable Sorting
Edition: ES2019
Concept: priority queue
What you will learn:
Preserve input order among records that compare equally. Focus: priority queue.
*/

const jobs = [
    { id: "A", p: 2 },
    { id: "B", p: 1 },
    { id: "C", p: 2 }
];
console.log(
    jobs
        .sort((a, b) => b.p - a.p)
        .map((x) => x.id)
        .join(",")
);
/*
Expected Output:

A,C,B
*/
