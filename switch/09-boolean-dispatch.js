/*
Program: 09 - boolean dispatch
Difficulty: Hard
Feature: Switch Statements
Edition: ES3
Concept: boolean dispatch
What you will learn:
Select strictly matching cases with explicit breaks and defaults. Focus: boolean dispatch.
*/

const score = 85;
switch (true) {
    case score >= 90:
        console.log("A");
        break;
    case score >= 75:
        console.log("B");
        break;
}
/*
Expected Output:

B
*/
