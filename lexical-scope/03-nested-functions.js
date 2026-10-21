/*
Program: 03 - Nested lexical lookup
Difficulty: Easy
Feature: Lexical Scope
Concept: Nested lexical lookup
What you will learn:
A nested function searches its own scope, then successive enclosing scopes.
*/

const company = "Acme";
function createTeam() {
    const team = "Platform";
    function describeMember() {
        const member = "Asha";
        console.log(company + ":" + team + ":" + member);
    }
    describeMember();
}
createTeam();

/*
Expected Output:

Acme:Platform:Asha
*/
