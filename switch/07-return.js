/*
Program: 07 - return
Difficulty: Hard
Feature: Switch Statements
Edition: ES3
Concept: return
What you will learn:
Select strictly matching cases with explicit breaks and defaults. Focus: return.
*/

function label(n) {
    switch (n) {
        case 200:
            return "OK";
        default:
            return "OTHER";
    }
}
console.log(label(200));
/*
Expected Output:

OK
*/
