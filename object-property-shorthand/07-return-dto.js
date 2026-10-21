/*
Program: 07 — DTO-style return
Difficulty: Medium-Hard
Feature: Object Property Shorthand
Concept: DTO-style return
What you will learn:
How to use Object Property Shorthand for this use case.
*/

function userDto(id, name, active) {
    return { id, name, active };
}
console.log(userDto(1, "A", true).active);

/*
Expected Output:

true
*/
