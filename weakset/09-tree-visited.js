/*
Program: 09 — visited node marker
Difficulty: Hard
Feature: WeakSet
Concept: visited node marker
What you will learn:
How to use WeakSet for this specific use case.
*/

const visited = new WeakSet();
const node = { value: 1 };
visited.add(node);
console.log(visited.has(node));

/*
Expected Output:

true
*/
