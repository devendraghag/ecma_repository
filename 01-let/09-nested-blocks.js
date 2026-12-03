/*
Program: 09 — nested lexical lookup
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: let
Concept: nested lexical lookup
What you will learn:
How to use let for this specific use case.
*/

let value = 10;
{
    let value = 20;
    {
        let value = 30;
        console.log(value);
    }
    console.log(value);
}
console.log(value);

/*
Expected Output:

30
20
10
*/
