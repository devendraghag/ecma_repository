/*
Program: 01 - receiver
Difficulty: Easy
Feature: Function bind
Edition: ES5
Concept: receiver
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: receiver.
*/

function read() {
    return this.name;
}
console.log(read.bind({ name: "Asha" })());
/*
Expected Output:

Asha
*/
