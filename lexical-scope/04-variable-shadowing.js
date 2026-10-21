/*
Program: 04 - Nearest binding wins
Difficulty: Medium
Feature: Lexical Scope
Concept: Nearest binding wins
What you will learn:
An inner binding with the same name shadows the outer binding without changing it.
*/

const role = "USER";
function showRole() {
    const role = "ADMIN";
    function readRole() {
        console.log(role);
    }
    readRole();
}
showRole();
console.log(role);

/*
Expected Output:

ADMIN
USER
*/
