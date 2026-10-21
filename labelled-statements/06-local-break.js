/*
Program: 06 - local break
Difficulty: Medium
Feature: Labelled Statements
Edition: ES3
Concept: local break
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: local break.
*/

let n = 0;
outer: for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        n++;
        break;
    }
}
console.log(n);
/*
Expected Output:

3
*/
