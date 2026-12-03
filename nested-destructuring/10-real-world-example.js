/*
Program: 10 — nested order processing
Difficulty: Real-world / Interview
Feature: Nested Destructuring
Concept: nested order processing
What you will learn:
How to use Nested Destructuring for this use case.
*/

const response = {
    data: {
        order: { id: 9, customer: { name: "Neha" }, items: [{ sku: "A" }] }
    }
};
const {
    data: {
        order: {
            id,
            customer: { name },
            items: [{ sku }]
        }
    }
} = response;
console.log(`${id}:${name}:${sku}`);

/*
Expected Output:

9:Neha:A
*/
