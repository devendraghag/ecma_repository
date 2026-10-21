/*
Program: 03 - indent
Difficulty: Easy
Feature: JSON stringify Options
Edition: ES5
Concept: indent
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: indent.
*/

console.log(JSON.stringify({ id: 1 }, null, 2));
/*
Expected Output:

{
  "id": 1
}
*/
