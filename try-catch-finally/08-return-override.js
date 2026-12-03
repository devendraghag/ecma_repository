/*
Program: 08 - return override
Difficulty: Hard
Feature: Try Catch Finally
Edition: ES3
Concept: return override
What you will learn:
A return in finally overrides the earlier result; avoid this in cleanup..
*/

function read() {
    try {
        return "original";
    } finally {
        return "replacement";
    }
}
console.log(read());
/*
Expected Output:

replacement
*/
