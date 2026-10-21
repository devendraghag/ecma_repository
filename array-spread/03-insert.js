/*
Feature: Array Spread
Concept: Insert values between slices using spread
What you will learn:
Insert values between slices using spread.
*/

const values = [1, 4];
console.log([...values.slice(0, 1), 2, 3, ...values.slice(1)].join(","));

/*
Expected Output:

1,2,3,4
*/
