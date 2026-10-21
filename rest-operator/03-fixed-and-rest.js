/*
Program: 03 — fixed parameter plus rest
Difficulty: Easy
Feature: Rest Operator
Concept: fixed parameter plus rest
What you will learn:
How to use Rest Operator for this specific use case.
*/

function user(name, ...skills) {
    console.log(`${name}:${skills.join("|")}`);
}
user("Dev", "Java", "JS");

/*
Expected Output:

Dev:Java|JS
*/
