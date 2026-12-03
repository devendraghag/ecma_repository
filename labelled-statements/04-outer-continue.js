/*
Program: 04 - outer continue
Difficulty: Medium
Feature: Labelled Statements
Edition: ES3
Concept: outer continue
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: outer continue.
*/

outer: for (let i = 1; i <= 3; i++) {
    for (let j = 0; j < 1; j++) {
        if (i === 2) continue outer;
        console.log(i);
    }
}
/*
Expected Output:

1
3
*/
