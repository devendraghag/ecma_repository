# ECMAScript Learning Lab

**Read a concept. Predict the output. Run the example. Make it your own.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Runtime-Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Hands-on learning](https://img.shields.io/badge/Learning-Hands--on-2563EB?style=flat-square)

A hands-on JavaScript and ECMAScript reference for developers who want to understand language behavior through small, focused programs. Explore fundamentals, functions, objects, modules and modern APIs, then reinforce each topic with practice.

[Quick start](#quick-start) · [Learning paths](#choose-a-learning-path) · [Study routine](#a-simple-study-routine) · [Module catalog](#module-catalog) · [Verification](#verification)

## What you will find

- **Topic-focused folders** that keep explanations and examples together.
- **An extended catalog** documenting 119 additional modules, 1,190 runnable examples and 1,785 unsolved exercises.
- **Progressive examples:** the modules guide moves from easy programs to harder cases and a real-world or interview example.
- **Practice and revision:** module READMEs explain concepts, execution instructions and questions to check your understanding.
- **Runtime-aware verification:** unsupported native APIs are reported separately as skipped.

## Quick start

Install Node.js and Git, then clone the repository:

```bash
git clone https://github.com/devendraghag/ecma_repository.git
cd ecma_repository
node --version
node modules/01-named-import.js
```

The last command runs the first [ECMAScript modules example](modules/01-named-import.js). Read the [module guide](modules/README.md), explore the remaining examples, then try [practice.js](modules/practice.js).

Use a current Node.js release. Support for newer APIs varies by runtime; check the relevant module notes if a feature is unavailable. Run the Node-based course verifier directly:

```bash
node scripts/verify-course.cjs
```

## Choose a learning path

| Your goal | Suggested starting points |
| --- | --- |
| Build a strong foundation | [Data types](data-types/README.md) → [Type conversion](type-conversion/README.md) → [Equality](equality-comparison/README.md) → [Array basics](array-basics/README.md) |
| Understand functions and scope | [Functions](function/README.md) → [Lexical scope](lexical-scope/README.md) → [Call](function-call/README.md) → [Apply](function-apply/README.md) → [Bind](function-bind/README.md) |
| Write modular JavaScript | [Modules](modules/README.md) → [Classes](classes/README.md) → [Inheritance](class-inheritance/README.md) → [Dynamic import](dynamic-import/README.md) |
| Explore objects and collections | [Prototypes](object-prototypes/README.md) → [Property descriptors](property-descriptors/README.md) → [Collection iteration](collection-iteration/README.md) → [Proxy](proxy/README.md) |
| Study advanced language behavior | [Typed arrays](typed-arrays/README.md) → [ArrayBuffer](array-buffer/README.md) → [DataView](data-view/README.md) → [Async generators](async-generator-interaction/README.md) |

Returning for interview revision? Pick a topic, explain its rules aloud, predict an example output, and attempt a practice exercise before checking the guide.

## A simple study routine

1. **Read** the topic README and its important rules.
2. **Predict** the output before executing an example.
3. **Run** the program and explain any difference from your prediction.
4. **Experiment** locally by changing one input or condition.
5. **Practice** with the module exercises and revision questions.

> **For Java developers:** compare actual JavaScript behavior rather than assuming a direct Java equivalent. Pay particular attention to dynamic typing, coercion, prototypes, lexical scope and asynchronous execution.

<details>
<summary><strong>Try a 20-minute learning session</strong></summary>

- 5 minutes: read one module explanation and its rules.
- 5 minutes: predict and run two examples.
- 5 minutes: vary an input and explain the result.
- 5 minutes: attempt one exercise without copying the solution.

Keep a note of the behavior that surprised you and revisit it the next day.

</details>

## Module catalog

The full index below preserves the course links and edition labels. Use it as a reference after choosing a starting point above.

### Additional modules

These 119 modules extend the original course with 1190 runnable examples and 1785 unsolved exercises. Each folder has ten formatted examples, a README, and practice.js.

| Folder | Topic | Edition |
|---|---|---|
| [modules](modules/README.md) | ECMAScript Modules | ES2015 |
| [typed-arrays](typed-arrays/README.md) | Typed Arrays | ES2015–ES2025 |
| [array-buffer](array-buffer/README.md) | ArrayBuffer | ES2015 |
| [data-view](data-view/README.md) | DataView | ES2015 |
| [bigint-typed-arrays](bigint-typed-arrays/README.md) | BigInt Typed Arrays | ES2020 |
| [classes](classes/README.md) | Classes and Class Expressions | ES2015 |
| [class-inheritance](class-inheritance/README.md) | Class Inheritance | ES2015 |
| [class-static-methods](class-static-methods/README.md) | Static Methods | ES2015 |
| [proxy](proxy/README.md) | Proxy | ES2015 |
| [reflect](reflect/README.md) | Reflect | ES2015 |
| [symbol-registry](symbol-registry/README.md) | Symbol Registry | ES2015 |
| [symbol-hooks](symbol-hooks/README.md) | Well Known Symbol Hooks | ES2015+ |
| [object-is](object-is/README.md) | Object is | ES2015 |
| [object-get-own-property-symbols](object-get-own-property-symbols/README.md) | Object getOwnPropertySymbols | ES2015 |
| [object-set-prototype-of](object-set-prototype-of/README.md) | Object setPrototypeOf | ES2015 |
| [object-literal-prototype](object-literal-prototype/README.md) | Object Literal Prototype | ES2015 |
| [array-fill](array-fill/README.md) | Array fill | ES2015 |
| [array-copy-within](array-copy-within/README.md) | Array copyWithin | ES2015 |
| [array-iterators](array-iterators/README.md) | Array Iterators | ES2015 |
| [number-methods](number-methods/README.md) | Number Methods | ES2015 |
| [math-es2015](math-es2015/README.md) | Math ES2015 Additions | ES2015 |
| [unicode-strings](unicode-strings/README.md) | Unicode Strings | ES2015 |
| [string-raw](string-raw/README.md) | String raw | ES2015 |
| [regexp-unicode-sticky](regexp-unicode-sticky/README.md) | RegExp Unicode and Sticky Flags | ES2015 |
| [new-target](new-target/README.md) | new.target | ES2015 |
| [generator-interaction](generator-interaction/README.md) | Generator Interaction | ES2015 |
| [temporal-dead-zone](temporal-dead-zone/README.md) | Temporal Dead Zone | ES2015 |
| [collection-iteration](collection-iteration/README.md) | Map and Set Iteration APIs | ES2015 |
| [tail-calls](tail-calls/README.md) | Tail Position and Iterative Alternatives | ES2015 |
| [shared-array-buffer](shared-array-buffer/README.md) | SharedArrayBuffer | ES2017 |
| [atomics](atomics/README.md) | Atomics | ES2017 |
| [trailing-commas](trailing-commas/README.md) | Trailing Commas | ES2017 |
| [regexp-dot-all](regexp-dot-all/README.md) | RegExp dotAll | ES2018 |
| [regexp-named-groups](regexp-named-groups/README.md) | RegExp Named Capture Groups | ES2018 |
| [regexp-lookbehind](regexp-lookbehind/README.md) | RegExp Lookbehind | ES2018 |
| [regexp-unicode-properties](regexp-unicode-properties/README.md) | RegExp Unicode Property Escapes | ES2018 |
| [tagged-template-escapes](tagged-template-escapes/README.md) | Tagged Template Escape Semantics | ES2018 |
| [optional-catch-binding](optional-catch-binding/README.md) | Optional Catch Binding | ES2019 |
| [symbol-description](symbol-description/README.md) | Symbol description | ES2019 |
| [function-to-string](function-to-string/README.md) | Function toString | ES2019 |
| [stable-sort](stable-sort/README.md) | Stable Sorting | ES2019 |
| [json-unicode-semantics](json-unicode-semantics/README.md) | JSON Unicode Improvements | ES2019 |
| [dynamic-import](dynamic-import/README.md) | Dynamic import | ES2020 |
| [import-meta](import-meta/README.md) | import.meta | ES2020 |
| [global-this](global-this/README.md) | globalThis | ES2020 |
| [string-match-all](string-match-all/README.md) | String matchAll | ES2020 |
| [for-in-order](for-in-order/README.md) | for in Enumeration Order | ES2020 |
| [string-replace-all](string-replace-all/README.md) | String replaceAll | ES2021 |
| [finalization-registry](finalization-registry/README.md) | FinalizationRegistry | ES2021 |
| [aggregate-error](aggregate-error/README.md) | AggregateError | ES2021 |
| [class-fields](class-fields/README.md) | Public and Private Class Fields | ES2022 |
| [regexp-match-indices](regexp-match-indices/README.md) | RegExp Match Indices | ES2022 |
| [typed-array-modern-methods](typed-array-modern-methods/README.md) | Modern Typed Array Methods | ES2022–ES2023 |
| [symbols-in-weak-collections](symbols-in-weak-collections/README.md) | Symbols in Weak Collections | ES2023 |
| [object-group-by](object-group-by/README.md) | Object groupBy | ES2024 |
| [map-group-by](map-group-by/README.md) | Map groupBy | ES2024 |
| [promise-with-resolvers](promise-with-resolvers/README.md) | Promise withResolvers | ES2024 |
| [resizable-array-buffer](resizable-array-buffer/README.md) | Resizable ArrayBuffer | ES2024 |
| [growable-shared-array-buffer](growable-shared-array-buffer/README.md) | Growable SharedArrayBuffer | ES2024 |
| [array-buffer-transfer](array-buffer-transfer/README.md) | ArrayBuffer Transfer | ES2024 |
| [atomics-wait-async](atomics-wait-async/README.md) | Atomics waitAsync | ES2024 |
| [well-formed-strings](well-formed-strings/README.md) | Well Formed Unicode Strings | ES2024 |
| [regexp-unicode-sets](regexp-unicode-sets/README.md) | RegExp Unicode Sets | ES2024 |
| [iterator-helpers](iterator-helpers/README.md) | Iterator Helpers | ES2025 |
| [set-methods](set-methods/README.md) | Native Set Operations | ES2025 |
| [json-modules](json-modules/README.md) | JSON Modules and Import Attributes | ES2025 |
| [regexp-escape](regexp-escape/README.md) | RegExp escape | ES2025 |
| [regexp-modifiers](regexp-modifiers/README.md) | RegExp Scoped Modifiers | ES2025 |
| [regexp-duplicate-names](regexp-duplicate-names/README.md) | RegExp Duplicate Named Groups | ES2025 |
| [promise-try](promise-try/README.md) | Promise try | ES2025 |
| [float16](float16/README.md) | Float16 Numeric APIs | ES2025 |
| [array-from-async](array-from-async/README.md) | Array fromAsync | ES2026 |
| [iterator-concat](iterator-concat/README.md) | Iterator concat | ES2026 |
| [math-sum-precise](math-sum-precise/README.md) | Math sumPrecise | ES2026 |
| [error-is-error](error-is-error/README.md) | Error isError | ES2026 |
| [map-get-or-insert](map-get-or-insert/README.md) | Map getOrInsert | ES2026 |
| [weakmap-get-or-insert](weakmap-get-or-insert/README.md) | WeakMap getOrInsert | ES2026 |
| [uint8array-base64](uint8array-base64/README.md) | Uint8Array Base64 Conversion | ES2026 |
| [uint8array-hex](uint8array-hex/README.md) | Uint8Array Hex Conversion | ES2026 |
| [json-parse-source](json-parse-source/README.md) | JSON parse Source Access | ES2026 |
| [json-raw](json-raw/README.md) | Raw JSON | ES2026 |
| [data-types](data-types/README.md) | Data Types | ES1+ |
| [type-conversion](type-conversion/README.md) | Type Conversion | ES1+ |
| [equality-comparison](equality-comparison/README.md) | Equality and Comparison | ES1+ |
| [number-behavior](number-behavior/README.md) | Number Behavior | ES1+ |
| [operators](operators/README.md) | Additional Operators | ES1+ |
| [operator-precedence](operator-precedence/README.md) | Operator Precedence | ES1+ |
| [switch](switch/README.md) | Switch Statements | ES3 |
| [do-while](do-while/README.md) | Do While | ES3 |
| [labelled-statements](labelled-statements/README.md) | Labelled Statements | ES3 |
| [try-catch-finally](try-catch-finally/README.md) | Try Catch Finally | ES3 |
| [function-call](function-call/README.md) | Function call | ES3 |
| [function-apply](function-apply/README.md) | Function apply | ES3 |
| [function-bind](function-bind/README.md) | Function bind | ES5 |
| [arguments-object](arguments-object/README.md) | Arguments Object | ES1+ |
| [function-constructor](function-constructor/README.md) | Function Constructor | ES1+ |
| [eval](eval/README.md) | Direct and Indirect eval | ES1+ |
| [regular-expressions](regular-expressions/README.md) | Regular Expressions | ES3 |
| [date](date/README.md) | Date and Time | ES1+ |
| [number-parsing](number-parsing/README.md) | Number Parsing | ES1+ |
| [uri-encoding](uri-encoding/README.md) | URI Encoding | ES3 |
| [array-basics](array-basics/README.md) | Array Basics | ES1+ |
| [string-basics](string-basics/README.md) | String Basics | ES1+ |
| [math-basics](math-basics/README.md) | Math Basics | ES1+ |
| [object-prototypes](object-prototypes/README.md) | Object Prototypes | ES1+ |
| [strict-mode](strict-mode/README.md) | Strict Mode | ES5 |
| [object-accessors](object-accessors/README.md) | Getters and Setters | ES5 |
| [property-descriptors](property-descriptors/README.md) | Property Descriptors | ES5 |
| [object-inspection](object-inspection/README.md) | Object Inspection | ES3–ES2017 |
| [object-integrity](object-integrity/README.md) | Object Integrity | ES5 |
| [array-is-array](array-is-array/README.md) | Array isArray | ES5 |
| [array-index-of](array-index-of/README.md) | Array Index Searches | ES5 |
| [array-reduce-right](array-reduce-right/README.md) | Array reduceRight | ES5 |
| [json-parse](json-parse/README.md) | JSON parse | ES5 |
| [json-stringify-options](json-stringify-options/README.md) | JSON stringify Options | ES5 |
| [hashbang](hashbang/README.md) | Hashbang Scripts | ES2023 |
| [function-metadata](function-metadata/README.md) | Function Metadata and Name Inference | ES2015+ |
| [async-generator-interaction](async-generator-interaction/README.md) | Async Generator Interaction | ES2018 |
| [error-types](error-types/README.md) | Built-in Error Types | ES3+ |

## Verification

Run `node scripts/verify-course.cjs`. Native APIs unavailable in the current runtime are reported separately as skipped, not passed. See [verification results](scripts/course-verification.json). Expected outputs are authored in the catalog, not copied from execution results.

## Maintenance

The scripts/catalog-*.cjs files define the new course content. Run `node scripts/generate-course.cjs` to regenerate these modules. The generator uses an installed Prettier package, COURSE_PRETTIER_PATH, or the existing local fallback recorded in the script. Runtime verification uses only Node.js.

## Existing modules

The original root feature folders, [function](function/README.md), [lexical-scope](lexical-scope/README.md), and [additional original modules](ecmascript-learning/README.md) remain part of the course.

## Scope

This course covers language-level features through ES2026. It does not claim conformance with every normative algorithm or runtime implementation detail. ES2027 features such as Temporal and explicit resource management are outside this batch.
