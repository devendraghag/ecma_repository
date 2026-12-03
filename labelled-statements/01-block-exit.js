/*
Program: 01 - block exit
Difficulty: Easy
Feature: Labelled Statements
Edition: ES3
Concept: block exit
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: block exit.
*/

done: {
    console.log("start");
    break done;
    console.log("never");
}
/*
Expected Output:

start
*/
