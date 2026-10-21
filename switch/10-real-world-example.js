/*
Program: 10 - workflow
Difficulty: Real-world / Interview
Feature: Switch Statements
Edition: ES3
Concept: workflow
What you will learn:
Select strictly matching cases with explicit breaks and defaults. Focus: workflow.
*/

function next(s) {
    switch (s) {
        case "NEW":
            return "PAY";
        case "PAID":
            return "PACK";
        default:
            return "REVIEW";
    }
}
console.log(next("PAID"));
/*
Expected Output:

PACK
*/
