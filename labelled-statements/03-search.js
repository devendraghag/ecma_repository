/*
Program: 03 - search
Difficulty: Easy
Feature: Labelled Statements
Edition: ES3
Concept: search
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: search.
*/

let found;
search: for (const row of [[1, 2], [3]]) {
    for (const n of row) {
        if (n === 3) {
            found = n;
            break search;
        }
    }
}
console.log(found);
/*
Expected Output:

3
*/
