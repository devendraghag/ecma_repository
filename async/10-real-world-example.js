/*
Program: 10 — async service method
Difficulty: Real-world / Interview
Feature: async
Concept: async service method
What you will learn:
How to use async for this specific use case.
*/

async function getOrder() {
    return { total: 500 };
}
async function invoice() {
    const order = await getOrder();
    return order.total * 1.18;
}
invoice().then(console.log);

/*
Expected Output:

590
*/
