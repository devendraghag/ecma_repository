# Lexical Scope

## What is lexical scope?

JavaScript resolves a variable name using where the code is written. Lookup
starts in the current lexical environment and continues through enclosing
environments until a binding is found. A caller's local variables do not become
part of a called function's scope.

## Basic syntax

```js
const language = "JavaScript";
function showLanguage() {
    console.log(language);
}
showLanguage();
```

## How it works

A function can access its own parameters and local variables, plus bindings in
its enclosing scopes. An inner binding shadows an outer binding with the same
name. Outer functions cannot directly access variables local to inner functions.
Separate calls to a function create separate local environments.

A closure retains access to an enclosing environment even after the outer
function returns. Closures read bindings, so they can observe updates to those
bindings; they do not automatically capture frozen copies of values.

## Important rules and common mistakes

- Lexical scope follows definition location rather than the call site.
- let and const are block scoped; var is scoped to a function or its top-level
  environment rather than an ordinary block.
- A shadowing let or const binding is in its temporal dead zone before
  initialization. Reading it throws ReferenceError; lookup does not fall back
  to an outer binding with the same name.
- Sibling functions cannot directly read each other's local variables.
- A closure can keep captured data reachable. Retain closures only as long as needed.
- Lexical scope and lexical this are related but different topics. Arrow
  functions capture this from their enclosing environment; normal functions
  generally receive this according to how they are called.
- In Node.js, a top-level binding in a module is module scoped. It is not
  automatically a property of globalThis.

## When to use it

Use lexical scope to keep helper variables local, create configured functions,
and encapsulate state with closures. Avoid excessive nesting and unclear
shadowing when they make dependencies harder to follow.

## Program index

| # | File | Difficulty | Main concept |
|---|---|---|---|
| 01 | [01-outer-scope.js](01-outer-scope.js) | Easy | Outer scope access |
| 02 | [02-function-local-scope.js](02-function-local-scope.js) | Easy | Function-local scope |
| 03 | [03-nested-functions.js](03-nested-functions.js) | Easy | Nested lexical lookup |
| 04 | [04-variable-shadowing.js](04-variable-shadowing.js) | Medium | Nearest binding wins |
| 05 | [05-block-scope.js](05-block-scope.js) | Medium | Lexical scope in blocks |
| 06 | [06-definition-vs-call-site.js](06-definition-vs-call-site.js) | Medium | Definition scope versus call site |
| 07 | [07-closure-retains-scope.js](07-closure-retains-scope.js) | Medium-Hard | Closure retains access |
| 08 | [08-live-bindings.js](08-live-bindings.js) | Hard | Closures read current bindings |
| 09 | [09-independent-environments.js](09-independent-environments.js) | Hard | Independent lexical environments |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | Private shopping cart state |

## Run an example

From the repository root:

```sh
node lexical-scope/01-outer-scope.js
node lexical-scope/10-real-world-example.js
```

Each example is independent, includes expected output, and needs no dependencies.
The practice.js file contains 15 unsolved exercises.

## Related feature comparison

| Topic | Meaning |
|---|---|
| Lexical scope | Resolves bindings through the code's enclosing environments |
| Block scope | Limits let and const bindings to their enclosing block |
| Closure | Retains access to an enclosing lexical environment |
| Shadowing | An inner binding hides an outer binding with the same name |
| Lexical this | Arrows use this from the enclosing environment |

## Interview questions

1. **What decides lexical scope?** Where code is defined, rather than where a function is called.
2. **Can an inner function read outer variables?** Yes, unless a closer binding shadows them.
3. **Can an outer function read an inner function's locals?** Not directly; return a value or expose a function to access them.
4. **What is the scope chain?** The chain of enclosing lexical environments searched during name resolution.
5. **What is shadowing?** Declaring an inner binding with the same name as an outer binding.
6. **What is a closure?** A function together with access to its enclosing lexical environment.
7. **Do closures capture snapshots?** They retain access to bindings and can observe updates.
8. **Do separate factory calls share locals?** Each call creates its own locals, although both may reference shared outer data.
9. **Why does reading a shadowed let before initialization throw?** The inner binding exists but is uninitialized in its temporal dead zone.
10. **Is lexical scope the same as this?** No. Variable lookup is lexical; normal-function this usually depends on invocation, while arrow this is lexical.

## Java developer note

JavaScript closures can read and update captured let bindings. Java's captured
local variables must be final or effectively final, so do not transfer that
restriction to JavaScript.

## Quick revision

Definition location determines lookup. The nearest binding wins. Inner code can
read outer bindings. Closures preserve access. Each invocation has separate locals.
