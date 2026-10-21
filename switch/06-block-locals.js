/*
Program: 06 - block locals
Difficulty: Medium
Feature: Switch Statements
Edition: ES3
Concept: block locals
What you will learn:
Select strictly matching cases with explicit breaks and defaults. Focus: block locals.
*/

switch (2) {
    case 1: {
        const x = 1;
        console.log(x);
        break;
    }
    case 2: {
        const x = 2;
        console.log(x);
        break;
    }
}
/*
Expected Output:

2
*/
