/*
Program: 02 - Function Expression
Purpose: Store a function in a variable and call it through that variable.
Concept: The const binding cannot be used before initialization.
*/

const calculateTotal = function (price, quantity) {
    return price * quantity;
};

console.log(`Total: ${calculateTotal(250, 3)}`);

/*
Expected Output:
Total: 750
*/
