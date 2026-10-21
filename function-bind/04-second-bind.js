/*
Program: 04 - second bind
Difficulty: Medium
Feature: Function bind
Edition: ES5
Concept: second bind
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: second bind.
*/

function read() {
    return this.value;
}
const f = read.bind({ value: 1 });
console.log(f.bind({ value: 2 })());
/*
Expected Output:

1
*/
