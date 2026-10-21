/*
Program: 06 - Immediately Invoked Function Expression (IIFE)
Purpose: Execute a function immediately and keep local variables private.
Concept: Parentheses make the function an expression; the final () calls it.
*/

const appConfig = (function () {
    const environment = "development";
    const port = 8080;
    console.log("Initializing configuration");
    return { environment, port };
})();

console.log(`${appConfig.environment}:${appConfig.port}`);

/*
Expected Output:
Initializing configuration
development:8080
*/
