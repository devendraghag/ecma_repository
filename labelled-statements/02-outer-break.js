/*
Program: 02 - outer break
Difficulty: Easy
Feature: Labelled Statements
Edition: ES3
Concept: outer break
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: outer break.
*/

let n = 0;
outer: for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        n++;
        break outer;
    }
}
console.log(n);
/*
Expected Output:

1
*/
