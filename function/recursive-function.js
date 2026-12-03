/*
Program: 12 - Recursive Function
Purpose: Solve a problem by calling the same function with a smaller input.
Concept: A base case stops recursion, and each call moves toward it.
This example expects a non-negative integer. Deep recursion can exhaust
the call stack; use an iterative approach for very large inputs.
*/

function sumTo(number) {
    if (!Number.isInteger(number) || number < 0) {
        throw new RangeError("Expected a non-negative integer");
    }
    if (number === 0) return 0;
    return number + sumTo(number - 1);
}

console.log(`Sum from 1 to 5: ${sumTo(5)}`);
console.log(`Base case: ${sumTo(0)}`);

/*
Expected Output:
Sum from 1 to 5: 15
Base case: 0
*/
