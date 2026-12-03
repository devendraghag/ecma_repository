/*
Feature: Spread Operator
Concept: Insert items using actual array spread while preserving the source
What you will learn:
Insert items using actual array spread while preserving the source.
*/

const values = [1, 4];
const updated = [...values.slice(0, 1), 2, 3, ...values.slice(1)];
console.log(updated.join(","));

/*
Expected Output:

1,2,3,4
*/
