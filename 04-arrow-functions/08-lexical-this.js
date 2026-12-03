/*
Program: 08 — lexical this
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Arrow Functions
Concept: lexical this
What you will learn:
How to use Arrow Functions for this specific use case.
*/

const team = {
    name: "Core",
    members: ["A", "B"],
    labels() {
        return this.members.map(member => `${this.name}-${member}`);
    }
};
console.log(team.labels().join(","));

/*
Expected Output:

Core-A,Core-B
*/
