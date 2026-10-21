/*
Program: 08 - constructor
Difficulty: Hard
Feature: Function bind
Edition: ES5
Concept: constructor
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: constructor.
*/

function User(name) {
    this.name = name;
}
const Bound = User.bind(null, "Asha");
const user = new Bound();
console.log(user.name, user instanceof User);
/*
Expected Output:

Asha true
*/
