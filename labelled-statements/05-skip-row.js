/*
Program: 05 - skip row
Difficulty: Medium
Feature: Labelled Statements
Edition: ES3
Concept: skip row
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: skip row.
*/

const out = [];
rows: for (const row of [[1, 2], [3, -1], [4]]) {
    for (const n of row) {
        if (n < 0) continue rows;
    }
    out.push(row.length);
}
console.log(out.join(","));
/*
Expected Output:

2,1
*/
