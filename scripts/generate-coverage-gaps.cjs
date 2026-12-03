const fs = require('node:fs');
const path = require('node:path');

let prettier;
try {
    prettier = require('prettier');
} catch {
    prettier = require(process.env.COURSE_PRETTIER_PATH || 'D:/Devendra Ghag Interview Preparation/02_Spring/emerald-housing-frontend/node_modules/prettier');
}

const root = path.resolve(__dirname, '..');
require('./catalog-coverage-gaps.cjs');
const { modules } = require('./course-catalog.cjs');

function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const module of modules) {
    const folder = path.join(root, module.id);
    fs.mkdirSync(folder, { recursive: true });
    if (module.esm) fs.writeFileSync(path.join(folder, 'package.json'), '{\n  "type": "module"\n}\n');
    for (const [name, source] of Object.entries(module.support || {})) {
        const supportPath = path.join(folder, name);
        fs.mkdirSync(path.dirname(supportPath), { recursive: true });
        let formattedSupport;
        try {
            formattedSupport = prettier.format(source, { parser: name.endsWith('.json') ? 'json' : 'babel', tabWidth: 4, trailingComma: 'none' });
        } catch {
            formattedSupport = source;
        }
        fs.writeFileSync(supportPath, formattedSupport);
    }
    const rows = [];
    module.examples.forEach((example, index) => {
        const number = String(index + 1).padStart(2, '0');
        const slug = example.concept.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const filename = index === 9 ? '10-real-world-example.js' : `${number}-${slug}.js`;
        const difficulty = index < 3 ? 'Easy' : index < 6 ? 'Medium' : index < 9 ? 'Hard' : 'Real-world / Interview';
        let body = example.code;
        if (module.async && !module.esm) body = `async function main() {\n${body}\n}\nmain().catch(error => { console.error(error); process.exitCode = 1; });`;
        const header = `/*\nProgram: ${number} - ${example.concept}\nDifficulty: ${difficulty}\nFeature: ${module.title}\nEdition: ${module.edition}\nConcept: ${example.concept}\nWhat you will learn:\n${example.lesson === example.concept ? module.description + ' Focus: ' + example.concept : example.lesson}.\n*/\n\n`;
        const footer = `\n/*\nExpected Output:\n\n${example.output}\n*/\n`;
        const source = prettier.format(header + body + footer, { parser: 'babel', tabWidth: 4, trailingComma: 'none', printWidth: 80 });
        fs.writeFileSync(path.join(folder, filename), source);
        rows.push(`| ${number} | [${filename}](${filename}) | ${difficulty} | ${example.concept} |`);
    });

    const runFile = '01-' + module.examples[0].concept.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.js';
    const readme = `# ${module.title}\n\nEdition: **${module.edition}**\n\n## What is this feature?\n\n${module.description}\n\n## Basic syntax\n\n\`\`\`js\n${module.examples[0].code}\n\`\`\`\n\n## How it works\n\n${module.examples.slice(0, 3).map(e => '- **' + e.concept + ':** ' + e.lesson + '.').join('\n')}\n\n## Important rules\n\n- Run each example independently; its expected output is included in the file.\n- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.\n- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.\n\n## Program index\n\n| # | File | Difficulty | Concept |\n|---|---|---|---|\n${rows.join('\n')}\n\n## Run a program\n\nFrom the repository root:\n\n\`\`\`sh\nnode ${module.id}/${runFile}\n\`\`\`\n\n## Practice\n\n[practice.js](practice.js) contains fifteen unsolved exercises.\n\n## Specification\n\n[ECMA-262](https://tc39.es/ecma262/)\n\n## Java developer note\n\nCompare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.\n`;
    fs.writeFileSync(path.join(folder, 'README.md'), readme);

    const tasks = module.examples.map(example => `Demonstrate ${example.concept} with different input. Predict the output, run the program, and explain the relevant ECMAScript rule.`);
    tasks.push('Choose one edge case from this module and write a small program that distinguishes it from a similar feature.');
    tasks.push('Find a related API in ECMA-262 and compare its inputs, output, and mutation behavior.');
    tasks.push('Summarize one portability or runtime compatibility concern shown by these examples.');
    tasks.push('Build a small workflow using two examples from this module and explain each intermediate value.');
    const practice = '/* Practice problems for ' + module.title + '. Solutions are intentionally omitted. */\n\n' + tasks.map((task, index) => `/*\nPractice ${index + 1} - ${index < 5 ? 'Easy' : index < 10 ? 'Medium' : 'Difficult'}\n\nTask:\n${task}\nPrint deterministic output or verify a deterministic invariant.\n*/\n\n// Write your solution below:\n`).join('\n');
    fs.writeFileSync(path.join(folder, 'practice.js'), prettier.format(practice, { parser: 'babel', tabWidth: 4 }));

    const html = `<details id="doc-${209 + modules.indexOf(module)}">\n  <summary>${module.id}/README.md</summary>\n  <pre>${escapeHtml(readme)}</pre>\n</details>`;
    const masterPath = path.join(root, 'MASTER.html');
    let master = fs.readFileSync(masterPath, 'utf8');
    const existing = new RegExp(`<details id="doc-${209 + modules.indexOf(module)}">[\\s\\S]*?<summary>${module.id}/README\\.md</summary>[\\s\\S]*?</details>`);
    if (existing.test(master)) master = master.replace(existing, html);
    else master = master.replace('</main>', `${html}\n</main>`);
    fs.writeFileSync(masterPath, master, 'utf8');
}

const masterPath = path.join(root, 'MASTER.html');
let master = fs.readFileSync(masterPath, 'utf8');
const documentCount = (master.match(/<details id=/g) || []).length;
master = master.replace(/\d+ Markdown documents, (?:preserved as source text|rendered as readable HTML)\./, `${documentCount} Markdown documents, rendered as readable HTML.`);
fs.writeFileSync(masterPath, master, 'utf8');
console.log(`Generated ${modules.length} coverage-gap modules, ${modules.length * 10} example programs, and updated MASTER.html.`);
