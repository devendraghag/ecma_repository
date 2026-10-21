# Function types - Quick comparison

Twelve standalone programs demonstrate common JavaScript function forms and
usage patterns. Each file includes an explanation and expected output.

| # | Function type | Main purpose | Program |
|---|---|---|---|
| 1 | Function Declaration | Normal reusable function | [function-declaration.js](function-declaration.js) |
| 2 | Function Expression | Store a function in a variable | [function-expression.js](function-expression.js) |
| 3 | Arrow Function | Short modern syntax and lexical this | [arrow-function.js](arrow-function.js) |
| 4 | Anonymous Function | Function without an explicit name | [anonymous-function.js](anonymous-function.js) |
| 5 | Named Function Expression | Function expression with its own internal name | [named-function-expression.js](named-function-expression.js) |
| 6 | IIFE | Execute immediately | [iife.js](iife.js) |
| 7 | Callback Function | Pass a function to another function for invocation | [callback-function.js](callback-function.js) |
| 8 | Higher-Order Function | Accept or return a function | [higher-order-function.js](higher-order-function.js) |
| 9 | Async Function | Return a Promise and work with asynchronous operations | [async-function.js](async-function.js) |
| 10 | Generator Function | Pause and resume execution | [generator-function.js](generator-function.js) |
| 11 | Constructor Function | Create objects using new | [constructor-function.js](constructor-function.js) |
| 12 | Recursive Function | Call itself with a terminating base case | [recursive-function.js](recursive-function.js) |

## Run a program

From the repository root, run:

```sh
node function/function-declaration.js
node function/async-function.js
```

Replace the filename to run any other example. No dependencies are needed.

## Important distinctions

- These categories overlap. A callback can be an arrow function, a declaration,
  or a function expression. A named function expression can also be recursive.
- Declaration, expression, arrow, async, and generator describe syntax or
  function behavior. Callback, higher-order, constructor, and recursive describe
  roles or usage; IIFE describes immediate invocation.
- A callback does not automatically run asynchronously. The receiving function
  decides when to invoke it. That receiving function is a higher-order function.
- Async functions always return Promises. Await pauses the current async
  function; it does not block the entire JavaScript runtime.
- Generators return iterators. Yield pauses execution; next() resumes it.
- Arrow functions capture the surrounding this and cannot be constructors.
- With const function expressions, call the function after initialization.
- Recursive functions need a base case and progress toward that base case.

