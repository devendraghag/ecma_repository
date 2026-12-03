/*
Program: 04 - Anonymous Function
Purpose: Use a function without an explicit name for a one-time operation.
Concept: This anonymous function expression is passed directly to map.
Anonymous functions can also be stored in variables; JavaScript may infer
a name for debugging even when the syntax has no explicit function name.
*/

const prices = [100, 200, 300];
const discountedPrices = prices.map(function (price) {
    return price * 0.9;
});

console.log(`Discounted prices: ${discountedPrices.join(",")}`);

/*
Expected Output:
Discounted prices: 90,180,270
*/
