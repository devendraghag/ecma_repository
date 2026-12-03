/*
Program: 07 - nested block
Difficulty: Hard
Feature: Labelled Statements
Edition: ES3
Concept: nested block
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: nested block.
*/

let state = "old";
exit: {
    {
        state = "new";
        break exit;
    }
    state = "never";
}
console.log(state);
/*
Expected Output:

new
*/
