/*
Program: 06 - delete shadow
Difficulty: Medium
Feature: Object Prototypes
Edition: ES1+
Concept: delete shadow
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: delete shadow.
*/

const x = Object.create({ value: 1 });
x.value = 2;
delete x.value;
console.log(x.value);
/*
Expected Output:

1
*/
