/*
Program: 10 — entity lookup index
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Map
Concept: entity lookup index
What you will learn:
How to use Map for this specific use case.
*/

const users=[{id:1,name:"A"},{id:2,name:"B"}]; const byId=new Map(users.map(u=>[u.id,u])); console.log(byId.get(2).name);

/*
Expected Output:

B
*/
