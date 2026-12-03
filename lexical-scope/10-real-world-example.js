/*
Program: 10 - Private shopping cart state
Difficulty: Real-world / Interview
Feature: Lexical Scope
Concept: Private shopping cart state
What you will learn:
Methods close over private cart state and a configured discount rate.
*/

function createCart(discountRate) {
    let subtotal = 0;
    return {
        add(price) {
            subtotal += price;
        },
        total() {
            return subtotal * (1 - discountRate);
        }
    };
}
const cart = createCart(0.1);
cart.add(100);
cart.add(200);
console.log("Total: " + cart.total());
console.log("Exposes subtotal: " + Object.hasOwn(cart, "subtotal"));

/*
Expected Output:

Total: 270
Exposes subtotal: false
*/
