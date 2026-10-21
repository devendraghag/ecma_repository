/*
Program: 01 - Outer scope access
Difficulty: Easy
Feature: Lexical Scope
Concept: Outer scope access
What you will learn:
A function can read a binding declared in its enclosing scope.
*/

const language = "JavaScript";
function showLanguage() {
    console.log(language);
}
showLanguage();

/*
Expected Output:

JavaScript
*/
