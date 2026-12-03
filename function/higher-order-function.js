/*
Program: 08 - Higher-Order Function
Purpose: Accept another function, return a function, or do both.
Concept: applyOperation accepts a function; createMultiplier returns one.
The returned function retains access to factor through a closure.
*/

function applyOperation(value, operation) {
    return operation(value);
}

function createMultiplier(factor) {
    return function (value) {
        return value * factor;
    };
}

const triple = createMultiplier(3);
console.log(`Triple: ${triple(4)}`);
console.log(`Applied: ${applyOperation(5, triple)}`);

/*
Expected Output:
Triple: 12
Applied: 15
*/
