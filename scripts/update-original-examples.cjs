const fs=require('fs'),path=require('path');
const prettier=require('D:/Devendra Ghag Interview Preparation/02_Spring/emerald-housing-frontend/node_modules/prettier');
const root=path.resolve(__dirname,'..');
function write(file,feature,concept,body,expected){
 const source=`/*\nFeature: ${feature}\nConcept: ${concept}\nWhat you will learn:\n${concept}.\n*/\n\n${body}\n\n/*\nExpected Output:\n\n${expected}\n*/\n`;
 fs.writeFileSync(path.join(root,file),prettier.format(source,{parser:'babel',tabWidth:4,trailingComma:'none'}));
}
const folder='ecmascript-learning/top-level-await/';
fs.writeFileSync(path.join(root,folder,'package.json'),'{\n    "type": "module"\n}\n');
fs.writeFileSync(path.join(root,folder,'feature-module.mjs'),'export const name = "feature-module";\n');
fs.writeFileSync(path.join(root,folder,'configuration.mjs'),'export const configuration = await Promise.resolve("config");\n');
write(folder+'08-dynamic-import-concept.js','Top-Level await','Await a real dynamically imported ES module',String.raw`const moduleInfo = await import("./feature-module.mjs"); console.log(moduleInfo.name);`,'feature-module');
write(folder+'09-module-ordering.js','Top-Level await','Wait for a dependency with top-level await before evaluating its consumer',String.raw`import { configuration } from "./configuration.mjs"; console.log(configuration + "-ready");`,'config-ready');
write('ecmascript-learning/lexical-this/09-bind-vs-arrow.js','Lexical this','Compare bound normal callbacks with arrows that capture this',String.raw`const obj = { value: 4, run() { function read() { return this.value; } const bound = [1].map(read.bind(this))[0]; const arrow = [1].map(() => this.value)[0]; return [bound, arrow]; } }; console.log(obj.run().join(","));`,'4,4');
write('ecmascript-learning/lexical-this/06-class-arrow-field-concept.js','Lexical this','Declare an actual class arrow field that remains bound when detached',String.raw`class Counter { value = 2; read = () => this.value; } const counter = new Counter(); const read = counter.read; console.log(read());`,'2');
write('ecmascript-learning/weak-references/09-supporting-finalization-concept.js','Weak References','Register cleanup holdings and explicitly unregister without relying on garbage collection',String.raw`const registry = new FinalizationRegistry(() => {}); const target = {}; const token = {}; registry.register(target, "metadata", token); console.log(typeof FinalizationRegistry); console.log(registry.unregister(token));`,'function\ntrue');
write('spread-operator/08-insert-array.js','Spread Operator','Insert items using actual array spread while preserving the source',String.raw`const values = [1, 4]; const updated = [...values.slice(0, 1), 2, 3, ...values.slice(1)]; console.log(updated.join(","));`,'1,2,3,4');
write('array-spread/03-insert.js','Array Spread','Insert values between slices using spread',String.raw`const values = [1, 4]; console.log([...values.slice(0, 1), 2, 3, ...values.slice(1)].join(","));`,'1,2,3,4');
console.log('Updated seven original demonstrations and configured the top-level-await folder as ES modules.');
