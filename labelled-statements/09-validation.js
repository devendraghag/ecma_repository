/*
Program: 09 - validation
Difficulty: Hard
Feature: Labelled Statements
Edition: ES3
Concept: validation
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: validation.
*/

let valid = true;
check: {
    for (const n of [1, 0]) {
        if (!n) {
            valid = false;
            break check;
        }
    }
}
console.log(valid);
/*
Expected Output:

false
*/
