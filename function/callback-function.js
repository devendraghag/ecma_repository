/*
Program: 07 - Callback Function
Purpose: Pass a function to another function for that function to invoke.
Concept: Pass printReceipt, not printReceipt(). Callbacks can run
synchronously, as here, or asynchronously, such as with setTimeout.
*/

function processOrder(order, onComplete) {
    console.log(`Processing order: ${order.id}`);
    onComplete(`Receipt: ${order.id}:${order.total}`);
}

function printReceipt(receipt) {
    console.log(receipt);
}

processOrder({ id: 101, total: 750 }, printReceipt);

/*
Expected Output:
Processing order: 101
Receipt: 101:750
*/
