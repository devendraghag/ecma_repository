/*
Program: 03 - Arrow Function
Purpose: Write concise functions, especially array callbacks.
Concept: An expression body returns implicitly. Arrows capture this from
their enclosing scope and cannot be called with new.
*/

const square = (number) => number * number;
const createUser = (name) => ({ name, active: true });

console.log(`Square: ${square(5)}`);
console.log(`Doubled: ${[1, 2, 3].map((number) => number * 2).join(",")}`);
console.log(JSON.stringify(createUser("Asha")));

/*
Expected Output:
Square: 25
Doubled: 2,4,6
{"name":"Asha","active":true}
*/
