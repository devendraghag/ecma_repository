/*
Program: 08 - pair search
Difficulty: Hard
Feature: Labelled Statements
Edition: ES3
Concept: pair search
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: pair search.
*/

let pair;
pairs: for (const a of [1, 2]) {
    for (const b of [4, 5]) {
        if (a + b === 7) {
            pair = a + ":" + b;
            break pairs;
        }
    }
}
console.log(pair);
/*
Expected Output:

2:5
*/
