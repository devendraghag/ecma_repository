/*
Program: 09 — shorthand + computed + method
Difficulty: Hard
Feature: Enhanced Object Literals
Concept: shorthand + computed + method
What you will learn:
How to use Enhanced Object Literals for this specific use case.
*/

const id = 7,
    key = "role";
const user = {
    id,
    [key]: "ADMIN",
    describe() {
        return `${this.id}:${this.role}`;
    }
};
console.log(user.describe());

/*
Expected Output:

7:ADMIN
*/
