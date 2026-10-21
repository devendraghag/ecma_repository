/*
Program: 01 - receiver
Difficulty: Easy
Feature: Function call
Edition: ES3
Concept: receiver
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: receiver.
*/

function read() {
    return this.name;
}
console.log(read.call({ name: "Asha" }));
/*
Expected Output:

Asha
*/
