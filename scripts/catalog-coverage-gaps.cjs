const { cases: c } = require('./course-catalog.cjs');

// Focused follow-up lessons for behaviors identified by the coverage audit.
c('array-method-gaps', 'Array and Typed Array Method Gaps', 'ES5–ES2026', 'Demonstrate the remaining Array string conversions and important TypedArray methods that were missing dedicated examples.', [
['array string conversion', 'console.log([1, 2, 3].toString());', '1,2,3'],
['array locale conversion', 'console.log([7].toLocaleString("en-US"));', '7'],
['nested array conversion', 'console.log([[1, 2], [3]].toString());', '1,2,3'],
['typed array static from', 'console.log(Uint8Array.from([2, 4], n => n * 2).join(","));', '4,8'],
['typed array static of', 'console.log(Uint8Array.of(3, 5).join(","));', '3,5'],
['typed array callback methods', 'const a = new Uint8Array([1, 2, 3]); let total = 0; a.forEach(n => total += n); console.log(a.map(n => n * 2).join(","), a.filter(n => n > 1).join(","), a.every(n => n > 0), a.some(n => n === 2), total);', '2,4,6 2,3 true true 6'],
['typed array search methods', 'const a = new Uint8Array([3, 6, 3, 9]); console.log(a.find(n => n > 4), a.findIndex(n => n === 9), a.includes(6), a.indexOf(3), a.lastIndexOf(3));', '6 3 true 0 2'],
['typed array reduce right', 'console.log(new Uint8Array([1, 2, 3]).reduceRight((a, n) => a - n));', '0'],
['typed array copy fill and iterators', 'const a = new Uint8Array([1, 2, 3]); a.copyWithin(1, 0, 2); const b = new Uint8Array([1, 2, 3]).fill(9, 1); const c = new Uint8Array([4, 5]); console.log(a.join(","), b.join(","), [...c.keys()].join(","), [...c.entries()].map(pair => pair.join(":")).join(","), [...c.values()].join(","));', '1,1,2 1,9,9 0,1 0:4,1:5 4,5'],
['typed array reverse and string conversion', 'const a = new Uint8Array([3, 1, 2]); console.log(a.sort().join(","), a.reverse().join(","), a.toString(), a.toLocaleString("en-US"));', '1,2,3 3,2,1 3,2,1 3,2,1']
]);

c('date-method-gaps', 'Date Method Coverage Gaps', 'ES1+', 'Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples.', [
['calendar getters', 'const d = new Date(2024, 0, 15, 12); console.log(d.getDate(), d.getDay(), d.getFullYear(), d.getMonth());', '15 1 2024 0'],
['time getters', 'const d = new Date(2024, 0, 15, 12, 34, 56, 789); console.log(d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds());', '12 34 56 789'],
['UTC getters', 'const d = new Date("2024-01-15T12:34:56.789Z"); console.log(d.getUTCDate(), d.getUTCDay(), d.getUTCFullYear(), d.getUTCHours(), d.getUTCMonth(), d.getUTCMinutes(), d.getUTCSeconds(), d.getUTCMilliseconds());', '15 1 2024 12 0 34 56 789'],
['UTC setters', 'const d = new Date("2024-01-15T12:34:56.000Z"); d.setUTCFullYear(2025); d.setUTCMonth(1); d.setUTCDate(2); d.setUTCHours(13); d.setUTCMinutes(14); d.setUTCSeconds(15); d.setUTCMilliseconds(16); console.log(d.toISOString());', '2025-02-02T13:14:15.016Z'],
['local setters', 'const d = new Date(2024, 0, 15, 12); d.setFullYear(2025); d.setMonth(1); d.setDate(2); console.log(d.getFullYear(), d.getMonth(), d.getDate());', '2025 1 2'],
['time setters', 'const d = new Date(0); d.setHours(1); d.setMinutes(2); d.setSeconds(3); d.setMilliseconds(4); console.log(d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds());', '1 2 3 4'],
['epoch setter and valueOf', 'const d = new Date(0); d.setTime(1234); console.log(d.valueOf(), d.getTime());', '1234 1234'],
['date string conversions', 'const d = new Date(2024, 0, 15, 12); console.log(d.toDateString().includes("2024"), d.toString().includes("2024"), d.toTimeString().includes(":"));', 'true true true'],
['locale conversions and timezone offset', 'const d = new Date(2024, 0, 15, 12); console.log(d.toLocaleDateString("en-US").includes("2024"), typeof d.toLocaleTimeString("en-US"), Number.isInteger(d.getTimezoneOffset()), d.toUTCString().includes("GMT"));', 'true string true true'],
['constructor rollover and offset parsing', 'const rollover = new Date(2024, 12, 1); const offset = new Date("2024-01-01T00:00:00+05:30"); console.log(rollover.getFullYear(), rollover.getMonth(), rollover.getDate(), offset.toISOString());', '2025 0 1 2023-12-31T18:30:00.000Z']
]);

c('builtin-value-method-gaps', 'Built-in Value and Conversion Methods', 'ES1+', 'Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins.', [
['object prototype conversions', 'const x = {}; console.log(Object.prototype.valueOf.call(x) === x, Object.prototype.toLocaleString.call(x));', 'true [object Object]'],
['legacy getter and setter definitions', 'const x = {}; x.__defineGetter__("name", () => "Ada"); x.__defineSetter__("age", value => x.savedAge = value); x.age = 7; console.log(x.name, x.savedAge);', 'Ada 7'],
['legacy accessor lookup', 'const x = { get name() { return "Ada"; }, set age(value) { this.savedAge = value; } }; console.log(typeof x.__lookupGetter__("name"), typeof x.__lookupSetter__("age"));', 'function function'],
['boolean conversions', 'const b = new Boolean(false); console.log(b.toString(), b.valueOf(), Boolean(b));', 'false false true'],
['number conversion and constants', 'const n = new Number(12); console.log(n.toString(), n.valueOf(), Number.MAX_VALUE > Number.MIN_VALUE, Number.isNaN(Number.NaN), Number.POSITIVE_INFINITY > Number.MAX_VALUE, Number.NEGATIVE_INFINITY < -Number.MAX_VALUE);', '12 12 true true true true'],
['bigint conversions and widths', 'const n = Object(12n); console.log(n.toString(), n.valueOf(), BigInt.asIntN(8, 130n), BigInt.asUintN(8, -1n));', '12 12 -126 255'],
['symbol primitive extraction', 'const s = Object(Symbol("key")); console.log(s.valueOf().description);', 'key'],
['string wrapper and locale case', 'const s = new String("hello"); console.log(s.toString(), s.valueOf(), "hello".toLocaleUpperCase("en-US"));', 'hello hello HELLO'],
['regexp string and accessors', 'const r = /a/gi; console.log(r.toString(), r.dotAll, r.global, r.ignoreCase, r.multiline, r.source);', '/a/gi false true true false a'],
['locale conversions', 'console.log((1234).toLocaleString("en-US"), (1234n).toLocaleString("en-US"), [1, 2].toString(), [1, 2].toLocaleString("en-US"));', '1,234 1,234 1,2 1,2']
]);

c('proxy-trap-gaps', 'Remaining Proxy Traps', 'ES2015', 'Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility.', [
['defineProperty trap', 'const p = new Proxy({}, { defineProperty(t, k, d) { console.log(String(k), d.value); return Reflect.defineProperty(t, k, d); } }); p.id = 7;', 'id 7'],
['getOwnPropertyDescriptor trap', 'const p = new Proxy({ id: 7 }, { getOwnPropertyDescriptor(t, k) { console.log(String(k)); return Reflect.getOwnPropertyDescriptor(t, k); } }); console.log(Object.getOwnPropertyDescriptor(p, "id").value);', 'id\n7'],
['getPrototypeOf trap', 'const p = new Proxy({}, { getPrototypeOf() { return null; } }); console.log(Object.getPrototypeOf(p));', 'null'],
['setPrototypeOf trap', 'const p = new Proxy({}, { setPrototypeOf() { console.log("blocked"); return false; } }); console.log(Reflect.setPrototypeOf(p, null));', 'blocked\nfalse'],
['isExtensible trap', 'const target = {}; const p = new Proxy(target, { isExtensible(t) { console.log("checked"); return Reflect.isExtensible(t); } }); console.log(Object.isExtensible(p));', 'checked\ntrue'],
['preventExtensions trap', 'const p = new Proxy({}, { preventExtensions(t) { console.log("sealed"); return Reflect.preventExtensions(t); } }); console.log(Object.preventExtensions(p) === p);', 'sealed\ntrue'],
['descriptor validation', 'const p = new Proxy({}, { getOwnPropertyDescriptor() { return { configurable: false, value: 1 }; } }); try { Object.getOwnPropertyDescriptor(p, "x"); } catch (e) { console.log(e.name); }', 'TypeError'],
['prototype invariant', 'const p = new Proxy({}, { getPrototypeOf() { return null; } }); Object.preventExtensions(p); try { Object.getPrototypeOf(p); } catch (e) { console.log(e.name); }', 'TypeError'],
['trap with Reflect', 'const target = { id: 1 }; const p = new Proxy(target, { defineProperty(t, k, d) { return Reflect.defineProperty(t, k, d); } }); Object.defineProperty(p, "id", { value: 2 }); console.log(target.id);', '2'],
['configuration guard', 'const target = Object.preventExtensions({}); const p = new Proxy(target, { isExtensible() { return true; } }); try { Object.isExtensible(p); } catch (e) { console.log(e.name); }', 'TypeError']
]);

c('language-semantics-gaps', 'Language Semantics Edge Cases', 'ES1+', 'Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage.', [
['var hoisting and return newline', 'function read() { console.log(value); var value = 3; } const result = new Function("return\\n 7")(); read(); console.log(result);', 'undefined\nundefined'],
['duplicate lexical declaration', 'try { new Function("let x; let x;"); } catch (e) { console.log(e.name); }', 'SyntaxError'],
['strict non-simple parameters', 'try { new Function("a = 1", "\\\"use strict\\\"; return a;"); } catch (e) { console.log(e.name); }', 'SyntaxError'],
['boolean wrapper truthiness', 'const wrapped = new Boolean(false); console.log(Boolean(wrapped), wrapped.valueOf());', 'true false'],
['not equal operators', 'console.log(1 != "1", 1 !== "1");', 'false true'],
['compound bitwise assignments', 'let n = 3; n |= 4; n ^= 1; n <<= 1; n >>= 1; n >>>= 1; console.log(n);', '3'],
['escaped identifier', 'const \\u006eame = "Ada"; console.log(name);', 'Ada'],
['string line continuation', String.raw`const text = "first\
second"; console.log(text);`, 'firstsecond'],
['empty statement and throw newline', 'let count = 0; for (let i = 0; i < 3; i++); try { new Function("throw\\nnew Error(\\\"bad\\\")"); } catch (e) { console.log(count, e.name); }', '0 SyntaxError'],
['debugger statement', 'let value = 1; debugger; value += 1; console.log(value);', '2']
]);

c('promise-iterator-edge-gaps', 'Promise and Iterator Edge Cases', 'ES2015–ES2025', 'Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs.', [
['microtask ordering', 'console.log("sync"); Promise.resolve().then(() => console.log("promise")); queueMicrotask(() => console.log("microtask")); console.log("end");', 'sync\nend\npromise\nmicrotask'],
['promise self resolution', 'let resolve; const p = new Promise(r => { resolve = r; }); resolve(p); p.catch(e => console.log(e instanceof TypeError));', 'true'],
['empty race remains pending', 'let settled = false; Promise.race([]).then(() => settled = true, () => settled = true); queueMicrotask(() => console.log(settled));', 'false'],
['iterator return on break', 'const source = { [Symbol.iterator]() { let n = 0; return { next() { return { value: ++n, done: false }; }, return() { console.log("closed"); return { done: true }; } }; } }; for (const n of source) { console.log(n); break; }', '1\nclosed'],
['iterator helper take', 'console.log(typeof Iterator === "function" ? Iterator.from([1, 2, 3]).map(n => n * 2).take(2).toArray().join(",") : "SKIP: Iterator helpers unsupported");', '2,4'],
['async rejection handling', 'async function run() { try { await Promise.reject(new Error("failed")); } catch (e) { console.log(e.message); } } run();', 'failed'],
['thenable assimilation', 'const thenable = { then(resolve) { resolve(7); } }; Promise.resolve(thenable).then(value => console.log(value));', '7'],
['all settled result shapes', 'Promise.allSettled([Promise.resolve(1), Promise.reject("x")]).then(r => console.log(r.map(x => x.status).join(",")));', 'fulfilled,rejected'],
['generator finally cleanup', 'function* values() { try { yield 1; yield 2; } finally { console.log("cleanup"); } } for (const value of values()) { console.log(value); break; }', '1\ncleanup'],
['iterator helper runtime guard', 'console.log(typeof Iterator === "function" ? Iterator.from([1]).toArray()[0] : "SKIP: Iterator helpers unsupported");', '1']
], { async: true });

c('es2027-preview', 'ECMAScript 2027 Finished Proposal Preview', 'ES2027 draft', 'Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes.', [
['Temporal availability', 'console.log(typeof Temporal === "object" ? "Temporal available" : "SKIP: Temporal unsupported");', 'SKIP: Temporal unsupported'],
['explicit resource management syntax', 'console.log(typeof Symbol.dispose === "symbol" ? "dispose symbol available" : "SKIP: dispose unsupported");', 'SKIP: dispose unsupported'],
['Atomics pause availability', 'console.log(typeof Atomics.pause === "function" ? "pause available" : "SKIP: Atomics.pause unsupported");', 'SKIP: Atomics.pause unsupported'],
['iterator chunking availability', 'console.log(typeof Iterator === "function" && typeof Iterator.prototype.chunks === "function" ? "chunks available" : "SKIP: iterator chunking unsupported");', 'SKIP: iterator chunking unsupported'],
['iterator includes availability', 'console.log(typeof Iterator === "function" && typeof Iterator.prototype.includes === "function" ? "includes available" : "SKIP: iterator includes unsupported");', 'SKIP: iterator includes unsupported'],
['iterator join availability', 'console.log(typeof Iterator === "function" && typeof Iterator.prototype.join === "function" ? "join available" : "SKIP: iterator join unsupported");', 'SKIP: iterator join unsupported'],
['joint iteration availability', 'console.log(typeof Iterator === "function" && typeof Iterator.zip === "function" ? "joint iteration available" : "SKIP: joint iteration unsupported");', 'SKIP: joint iteration unsupported'],
['upsert availability', 'console.log(typeof Map.prototype.getOrInsert === "function" ? "Map getOrInsert available" : "SKIP: upsert API unsupported");', 'SKIP: upsert API unsupported'],
['stage four scope', 'console.log("Treat finished proposals separately from the ES2026 edition.");', 'Treat finished proposals separately from the ES2026 edition.'],
['feature detection pattern', 'const available = typeof Temporal === "object"; console.log(available ? "run Temporal example" : "skip Temporal example");', 'skip Temporal example']
]);

c('class-initialization-gaps', 'Class Initialization Edge Cases', 'ES2015–ES2022', 'Trace base and derived initialization order and observe private brand checks on the wrong receiver.', [
['base initialization order', 'const log = []; class Base { field = (log.push("base field"), 1); constructor() { log.push("base constructor"); } } new Base(); console.log(log.join(","));', 'base field,base constructor'],
['derived initialization order', 'const log = []; class Base { constructor() { log.push("base constructor"); } } class Child extends Base { field = (log.push("child field"), 2); constructor() { log.push("before super"); super(); log.push("after super"); } } new Child(); console.log(log.join(","));', 'before super,base constructor,child field,after super'],
['derived field does not call inherited setter', 'let calls = 0; class Base { set value(v) { calls++; } } class Child extends Base { value = 3; } const child = new Child(); console.log(child.value, calls);', '3 0'],
['private field brand check', 'class Box { #value = 7; read(other) { return other.#value; } } const a = new Box(); try { a.read({}); } catch (e) { console.log(e.name); }', 'TypeError'],
['private method wrong receiver', 'class Box { #read() { return 1; } call(other) { return other.#read(); } } try { new Box().call({}); } catch (e) { console.log(e.name); }', 'TypeError'],
['private accessor wrong receiver', 'class Box { get #value() { return 7; } read(other) { return other.#value; } } try { new Box().read({}); } catch (e) { console.log(e.name); }', 'TypeError'],
['static initialization order', 'const log = []; class Base { static base = (log.push("base"), 1); } class Child extends Base { static child = (log.push("child"), 2); } console.log(log.join(","));', 'base,child'],
['static block order', 'const log = []; class Item { static first = (log.push("field"), 1); static { log.push("block"); } static second = (log.push("second"), 2); } console.log(log.join(","));', 'field,block,second'],
['private static brand', 'class Box { static #value = 7; static read(other) { return other.#value; } } try { Box.read({}); } catch (e) { console.log(e.name); }', 'TypeError'],
['constructor and field workflow', 'const log = []; class Record { id = (log.push("field"), 7); constructor() { log.push("constructor"); } } const record = new Record(); console.log(log.join(","), record.id);', 'field,constructor 7']
]);

c('function-constructor-gaps', 'Dynamic Function Constructor Variants', 'ES1+', 'Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior.', [
['ordinary Function constructor', 'const fn = new Function("a", "b", "return a + b"); console.log(fn(2, 3));', '5'],
['global scope isolation', 'const local = 7; const fn = new Function("return typeof local"); console.log(fn());', 'undefined'],
['GeneratorFunction constructor', 'const Ctor = Object.getPrototypeOf(function* () {}).constructor; const gen = new Ctor("yield 7")(); console.log(gen.next().value, gen.next().done);', '7 true'],
['AsyncFunction constructor', 'const Ctor = Object.getPrototypeOf(async function () {}).constructor; new Ctor("return await Promise.resolve(8)")().then(console.log);', '8'],
['AsyncGeneratorFunction constructor', 'const Ctor = Object.getPrototypeOf(async function* () {}).constructor; const gen = new Ctor("yield await Promise.resolve(9)")(); gen.next().then(result => console.log(result.value, result.done));', '9 false'],
['constructor name', 'const Ctor = Object.getPrototypeOf(function* () {}).constructor; console.log(Ctor.name);', 'GeneratorFunction'],
['constructor syntax error', 'try { new Function("return ("); } catch (e) { console.log(e.name); }', 'SyntaxError'],
['constructor strict mode', String.raw`const fn = new Function("use strict; return this"); console.log(fn());`, 'undefined'],
['constructor parameters', 'const fn = new Function("value", "return value * 2"); console.log(fn(6));', '12'],
['generated predicate workflow', 'const makeCheck = new Function("value", "return value !== null && value !== undefined"); console.log(makeCheck(0), makeCheck(null));', 'true false']
], { async: true });

c('regexp-pattern-gaps', 'Regular Expression Pattern Edge Cases', 'ES3+', 'Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods.', [
['negative lookahead', 'console.log(["cat", "car", "dog"].filter(word => /ca(?!r)/.test(word)).join(","));', 'cat'],
['lazy quantifier', String.raw`console.log("<a>one</a><a>two</a>".match(/<a>.*?<\/a>/)[0]);`, '<a>one</a>'],
['numeric backreference', String.raw`console.log("word word".match(/\b(\w+)\s+\1\b/)[0]);`, 'word word'],
['ordinary match', 'console.log("abc123".match(/[a-z]+/)[0]);', 'abc'],
['ordinary search', String.raw`console.log("abc123".search(/\d/));`, '3'],
['global match state', 'const re = /a/g; console.log("aba".match(re).join(","));', 'a,a'],
['capture groups', String.raw`const match = "2026-10".match(/(\d{4})-(\d{2})/); console.log(match[1], match[2]);`, '2026 10'],
['alternation and grouping', 'console.log(["color", "colour"].map(word => /colou?r/.test(word)).join(","));', 'true,true'],
['escaped punctuation', String.raw`console.log("a+b".match(/a\+b/)[0]);`, 'a+b'],
['validation workflow', String.raw`const code = "AB-123"; console.log(/^[A-Z]{2}-\d{3}$/.test(code));`, 'true']
]);

c('iterator-protocol-gaps', 'Iterator Protocol and Cleanup Gaps', 'ES2015–ES2025', 'Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available.', [
['for of closes iterator', 'const source = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return() { console.log("closed"); return { done: true }; } }; } }; for (const value of source) { console.log(value); break; }', '1\nclosed'],
['throw closes iterator', 'const source = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return() { console.log("closed"); return { done: true }; } }; } }; try { for (const value of source) { throw new Error("stop"); } } catch (e) { console.log(e.message); }', 'closed\nstop'],
['invalid iterator return', 'const source = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return() { return 1; } }; } }; try { for (const value of source) break; } catch (e) { console.log(e.name); }', 'TypeError'],
['Iterator subclass availability', 'console.log(typeof Iterator === "function" ? "Iterator base available" : "SKIP: Iterator base unsupported");', 'Iterator base available'],
['Iterator subclass example', 'console.log(typeof Iterator === "function" ? new (class Count extends Iterator { constructor() { super(); this.value = 0; } next() { return this.value < 2 ? { value: ++this.value, done: false } : { done: true }; } })().toArray().join(",") : "SKIP: Iterator subclass unsupported");', '1,2'],
['map helper cleanup', 'console.log(typeof Iterator === "function" ? Iterator.from([1, 2, 3]).map(n => n * 2).take(2).toArray().join(",") : "SKIP: Iterator helpers unsupported");', '2,4'],
['helper callback throw', 'if (typeof Iterator === "function") { try { Iterator.from([1, 2]).map(() => { throw new Error("bad"); }).next(); } catch (e) { console.log(e.message); } } else console.log("SKIP: Iterator helpers unsupported");', 'bad'],
['throw method forwarding', 'function* values() { try { yield 1; } catch (e) { yield e.message; } } const it = values(); it.next(); console.log(it.throw(new Error("sent")).value);', 'sent'],
['return method result', 'function* values() { yield 1; } const it = values(); it.next(); console.log(it.return(7).value, it.next().done);', '7 true'],
['iterator helper take closes source', 'function* values() { try { yield 1; yield 2; } finally { console.log("cleanup"); } } if (typeof Iterator === "function") console.log(Iterator.from(values()).take(1).toArray().join(",")); else console.log("SKIP: Iterator helpers unsupported");', 'cleanup\n1']
]);

c('module-edge-gaps', 'ECMAScript Module Edge Cases', 'ES2015–ES2025', 'Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies.', [
['side effect import', 'import "./support/side-effect.js"; console.log("entry");', 'module evaluated\nentry'],
['export star', 'import { answer } from "./support/barrel.js"; console.log(answer);', '42'],
['live export binding', 'import { value, increment } from "./support/live.js"; increment(); console.log(value);', '2'],
['cyclic module functions', 'import { first } from "./support/cycle-a.js"; console.log(first());', 'A'],
['import assignment failure', 'try { await import("./support/invalid-assignment.js"); } catch (error) { console.log(error.name); }', 'SyntaxError'],
['namespace is non extensible', 'const ns = await import("./support/live.js"); console.log(Object.isExtensible(ns));', 'false'],
['namespace assignment failure', 'const ns = await import("./support/live.js"); try { ns.value = 9; } catch (error) { console.log(error.name); }', 'TypeError'],
['failed async dependency', 'try { await import("./support/failing-async.js"); } catch (error) { console.log(error.message); }', 'dependency failed'],
['module namespace keys', 'const ns = await import("./support/barrel.js"); console.log(Object.keys(ns).join(","));', 'answer'],
['static import reuse', 'import { answer } from "./support/barrel.js"; console.log(answer + 1);', '43']
], {
    esm: true,
    async: true,
    support: {
        'support/side-effect.js': 'console.log("module evaluated");\n',
        'support/source.js': 'export const answer = 42;\n',
        'support/barrel.js': 'export * from "./source.js";\n',
        'support/live.js': 'export let value = 1; export function increment() { value++; }\n',
        'support/cycle-a.js': 'import { second } from "./cycle-b.js"; export function first() { return "A"; } export const label = second();\n',
        'support/cycle-b.js': 'import { first } from "./cycle-a.js"; export function second() { return first(); }\n',
        'support/invalid-assignment.js': 'import { value } from "./live.js"; value = 9;\n',
        'support/failing-async.js': 'await Promise.resolve(); throw new Error("dependency failed");\n'
    }
});

c('legacy-compatibility-gaps', 'Legacy ECMAScript Compatibility Features', 'ES1–Annex B', 'Keep non-recommended legacy APIs identifiable and explain their compatibility-only status with isolated examples.', [
['legacy escape', 'console.log(escape("a b"));', 'a%20b'],
['legacy unescape', 'console.log(unescape("a%20b"));', 'a b'],
['legacy substring', 'console.log("javascript".substr(4, 6));', 'script'],
['legacy trim and HTML wrappers', 'console.log("  x  ".trimLeft() + "|" + "  x  ".trimRight(), "x".bold(), "x".italics());', 'x  |  x <b>x</b> <i>x</i>'],
['legacy date year methods', 'const d = new Date(2000, 0, 1); const old = new Date(0); old.setYear(100); console.log(d.getYear(), old.getFullYear());', '100 100'],
['legacy date GMT alias', 'console.log(typeof new Date(0).toGMTString());', 'string'],
['legacy regexp compile', 'const re = /a/; re.compile("b"); console.log(re.test("b"));', 'true'],
['legacy proto accessor', 'const x = {}; x.__proto__ = { id: 7 }; console.log(x.id);', '7'],
['legacy octal escape', String.raw`console.log("\141");`, 'a'],
['Annex B block function', 'if (true) { function legacyBlockFunction() { return 7; } } console.log(typeof legacyBlockFunction);', 'function']
]);

c('data-view-accessor-gaps', 'DataView Accessor Coverage', 'ES2015', 'Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds.', [
['whole buffer view', 'const buffer = new ArrayBuffer(8); const view = new DataView(buffer); console.log(view.byteLength, view.byteOffset);', '8 0'],
['offset view', 'const buffer = new ArrayBuffer(8); const view = new DataView(buffer, 2, 4); console.log(view.byteLength, view.byteOffset);', '4 2'],
['remaining length default', 'const buffer = new ArrayBuffer(8); const view = new DataView(buffer, 3); console.log(view.byteLength, view.byteOffset);', '5 3'],
['backing buffer identity', 'const buffer = new ArrayBuffer(4); const view = new DataView(buffer, 1, 2); console.log(view.buffer === buffer);', 'true'],
['zero length view', 'const buffer = new ArrayBuffer(4); const view = new DataView(buffer, 4, 0); console.log(view.byteLength, view.byteOffset);', '0 4'],
['invalid range', 'try { new DataView(new ArrayBuffer(4), 3, 2); } catch (e) { console.log(e.name); }', 'RangeError'],
['invalid offset', 'try { new DataView(new ArrayBuffer(4), 5); } catch (e) { console.log(e.name); }', 'RangeError'],
['detached view transfer', 'const buffer = new ArrayBuffer(4); const view = new DataView(buffer); if (typeof structuredClone === "function") { structuredClone(buffer, { transfer: [buffer] }); try { console.log(view.byteLength); } catch (e) { console.log(e.name); } } else console.log("SKIP: transfer unsupported");', 'TypeError'],
['view boundaries', 'const buffer = new ArrayBuffer(6); const view = new DataView(buffer, 2, 3); console.log(view.byteOffset + view.byteLength <= view.buffer.byteLength);', 'true'],
['packet slice workflow', 'const packet = new ArrayBuffer(16); const header = new DataView(packet, 0, 4); const payload = new DataView(packet, 4); console.log(header.byteLength, payload.byteOffset, payload.byteLength);', '4 4 12']
]);
