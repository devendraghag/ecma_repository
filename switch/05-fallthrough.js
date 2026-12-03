/*
Program: 05 - fallthrough
Difficulty: Medium
Feature: Switch Statements
Edition: ES3
Concept: fallthrough
What you will learn:
Select strictly matching cases with explicit breaks and defaults. Focus: fallthrough.
*/

const out = [];
switch (1) {
    case 1:
        out.push(1);
    case 2:
        out.push(2);
        break;
}
console.log(out.join(","));
/*
Expected Output:

1,2
*/
