const fs = require('node:fs');
const path = require('node:path');
let prettier;
try { prettier = require('prettier'); } catch {
    const location = process.env.COURSE_PRETTIER_PATH || 'D:/Devendra Ghag Interview Preparation/02_Spring/emerald-housing-frontend/node_modules/prettier';
    prettier = require(location);
}
const root = path.resolve(__dirname, '..');
for (const file of fs.readdirSync(__dirname).filter(f => /^catalog-.*\.cjs$/.test(f)).sort()) require('./' + file);
const { modules } = require('./course-catalog.cjs');
const ids = new Set();
const manifest = [];
for (const module of modules) {
    if (ids.has(module.id)) throw new Error('Duplicate module: ' + module.id);
    ids.add(module.id);
    const folder = path.join(root, module.id);
    fs.mkdirSync(folder, { recursive: true });
    if (module.esm) fs.writeFileSync(path.join(folder, 'package.json'), '{\n    "type": "module"\n}\n');
    for (const [name, source] of Object.entries(module.support || {})) fs.writeFileSync(path.join(folder, name), name.endsWith('.json') ? JSON.stringify(JSON.parse(source), null, 4) + '\n' : prettier.format(source, { parser: 'babel', tabWidth: 4, trailingComma: 'none' }));
    const rows = [];
    module.examples.forEach((example, index) => {
        const number = String(index + 1).padStart(2, '0');
        const slug = example.concept.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const filename = index === 9 ? '10-real-world-example.js' : `${number}-${slug}.js`;
        const difficulty = index < 3 ? 'Easy' : index < 6 ? 'Medium' : index < 9 ? 'Hard' : 'Real-world / Interview';
        let body = example.code;
        let skip = null;
        if (module.guard) {
            skip = 'SKIP: ' + module.title + ' is not supported by this runtime';
            body = `if (${module.guard}) {\n${body}\n} else { console.log(${JSON.stringify(skip)}); }`;
        }
        if (module.async) body = `async function main() {\n${body}\n}\nmain().catch(error => { console.error(error); process.exitCode = 1; });`;
        const header = `/*\nProgram: ${number} - ${example.concept}\nDifficulty: ${difficulty}\nFeature: ${module.title}\nEdition: ${module.edition}\nConcept: ${example.concept}\nWhat you will learn:\n${example.lesson === example.concept ? module.description + " Focus: " + example.concept : example.lesson}.\n*/\n\n`;
        const footer = `\n/*\nExpected Output${module.guard ? ' (when supported)' : ''}:\n\n${example.output}\n${skip ? '\nUnsupported runtime output:\n' + skip + '\n' : ''}*/\n`;
        let source = prettier.format((header + body + footer).replace(/with \{ type: "json" \}/g, 'assert { type: "json" }'), { parser: 'babel', tabWidth: 4, trailingComma: 'none', printWidth: 80 });
        if (module.hashbang) source = "#!/usr/bin/env node\n" + source;
        if (module.id === "trailing-commas") {
            source = source.replace(/\((a|a, b|a = 7|host, port|\{ id \})\)/g, "($1,)");
            source = source.replace(/\bf\((1|1, 2|2, 3|\{ id: 7 \})\)/g, "f($1,)");
            source = source.replace(/connect\("localhost", 8080\)/g, 'connect("localhost", 8080,)');
        }
        fs.writeFileSync(path.join(folder, filename), source.replace(/assert (?=\{\s*type: "json")/g, "with "));
        manifest.push({ file: module.id + '/' + filename, expected: example.output, skip, edition: module.edition });
        rows.push(`| ${number} | [${filename}](${filename}) | ${difficulty} | ${example.concept} |`);
    });
    const extraTasks = module.practice || [
        `Combine ${module.examples[0].concept} with ${module.examples[3].concept} using different sample input. Explain the intermediate values.`,
        `Build a helper using ${module.title}; validate its inputs and demonstrate both a successful call and an invalid call.`,
        `Adapt ${module.examples[6].concept} to an empty or missing-input case. Explain whether the result is a value or an error.`,
        `Compare ${module.title} with a manual alternative. Show the return values and whether existing data changes.`,
        `Extend ${module.examples[9].concept} into a workflow with two valid inputs and one failure or boundary case.`
    ];
    const tasks = module.examples.map(e => `Demonstrate ${e.concept} using your own data. ${e.lesson}. Predict the result before running it.`).concat(extraTasks);
    const practice = '/* Practice problems for ' + module.title + '. Solutions are intentionally omitted. */\n\n' + tasks.map((task, i) => `/*\nPractice ${i + 1} - ${i < 5 ? 'Easy' : i < 10 ? 'Medium' : 'Difficult'}\n\nTask:\n${task}\nPrint deterministic output or verify a deterministic invariant.\n*/\n\n// Write your solution below:\n`).join('\n');
    fs.writeFileSync(path.join(folder, 'practice.js'), prettier.format(practice, { parser: 'babel', tabWidth: 4 }));
    const rules = module.rules || ['Run each example independently; its expected output is included in the file.', 'Observe the return value, input requirements, scope, and mutation behavior shown in each example.', 'The edition describes the main topic. Examples may also use later supporting syntax.'];
    const questions = [
        ['What does this feature do?', module.description],
        ['What is the smallest example?', 'See Program 01, which demonstrates ' + module.examples[0].concept + '.'],
        ['Which edge case should I study?', 'Program 07 demonstrates ' + module.examples[6].concept + '. ' + module.examples[6].lesson + '.'],
        ['How can it be used in a workflow?', 'Program 10 demonstrates ' + module.examples[9].concept + '.'],
        ['How should I verify my understanding?', 'Predict each output, run the example, then complete the fifteen exercises without copying the sample.'],
        ...[3,4,5,7,8].map(i => ['What does Program ' + String(i+1).padStart(2,'0') + ' demonstrate?', module.examples[i].concept + '. Expected output: ' + JSON.stringify(module.examples[i].output) + '.'])
    ];
    const readme = `# ${module.title}\n\nEdition: **${module.edition}**\n\n## What is this feature?\n\n${module.description}\n\n## Basic syntax\n\n\`\`\`js\n${module.examples[0].code}\n\`\`\`\n\n## How it works\n\n${module.examples.slice(0, 3).map(e => '- **' + e.concept + ':** ' + e.lesson + '.').join('\n')}\n\n## Important rules\n\n${rules.map(r => '- ' + r).join('\n')}${module.guard ? '\n- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.' : ''}${module.esm ? '\n- This folder declares type: module so Node.js runs its .js files as ES modules.' : ''}\n\n## Program index\n\n| # | File | Difficulty | Concept |\n|---|---|---|---|\n${rows.join('\n')}\n\n## Run a program\n\nFrom the repository root:\n\n\`\`\`sh\nnode ${module.id}/${manifest[manifest.length - 10].file.split('/').pop()}\n\`\`\`\n\n## Practice\n\n[practice.js](practice.js) contains fifteen unsolved exercises.\n\n## Interview revision\n\n${questions.map(([q,a]) => '**' + q + '** ' + a).join('\n\n')}\n\n## Specification\n\n[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)\n\n## Java developer note\n\nCompare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.\n`;
    fs.writeFileSync(path.join(folder, 'README.md'), readme);
}
fs.writeFileSync(path.join(root, 'scripts', 'course-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
const index = `# ECMAScript Learning\n\n## Additional modules\n\nThese ${modules.length} modules extend the original course with ${manifest.length} runnable examples and ${modules.length * 15} unsolved exercises. Each folder has ten formatted examples, a README, and practice.js.\n\n| Folder | Topic | Edition |\n|---|---|---|\n${modules.map(m => `| [${m.id}](${m.id}/README.md) | ${m.title} | ${m.edition} |`).join('\n')}\n\n## Verification\n\nRun \`node scripts/verify-course.cjs\`. Native APIs unavailable in the current runtime are reported separately as skipped, not passed. See [verification results](scripts/course-verification.json). Expected outputs are authored in the catalog, not copied from execution results.\n\n## Maintenance\n\nThe scripts/catalog-*.cjs files define the new course content. Run \`node scripts/generate-course.cjs\` to regenerate these modules. The generator uses an installed Prettier package, COURSE_PRETTIER_PATH, or the existing local fallback recorded in the script. Runtime verification uses only Node.js.\n\n## Existing modules\n\nThe original root feature folders, [function](function/README.md), [lexical-scope](lexical-scope/README.md), and [additional original modules](ecmascript-learning/README.md) remain part of the course.\n\n## Scope\n\nThis course covers language-level features through ES2026. It does not claim conformance with every normative algorithm or runtime implementation detail. ES2027 features such as Temporal and explicit resource management are outside this batch.\n`;
fs.writeFileSync(path.join(root, 'README.md'), index);
console.log(`Generated ${modules.length} modules, ${manifest.length} examples, ${modules.length * 15} exercises.`);
