/*
Program: 05 - Named Function Expression
Purpose: Give a function expression its own internal name.
Concept: factorial is available inside the function for self-reference;
outside, call the function through calculateFactorial.
*/

const calculateFactorial = function factorial(number) {
    if (number <= 1) return 1;
    return number * factorial(number - 1);
};

console.log(`Function name: ${calculateFactorial.name}`);
console.log(`Factorial of 5: ${calculateFactorial(5)}`);

/*
Expected Output:
Function name: factorial
Factorial of 5: 120
*/
