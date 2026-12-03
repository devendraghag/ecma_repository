const fs = require('node:fs');
const path = require('node:path');
const { execFile } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const manifest = require('./course-manifest.json');
const results = [];
let next = 0;
const normalize = text => text.replace(/\r\n/g, '\n').replace(/\n$/, '');
async function worker() {
    while (next < manifest.length) {
        const entry = manifest[next++];
        await new Promise(resolve => execFile(process.execPath, [path.join(root, entry.file)], { cwd: root, timeout: 10000, maxBuffer: 1024 * 1024, windowsHide: true }, (error, stdout, stderr) => {
            const output = normalize(stdout);
            const status = error || stderr ? 'failed' : output === entry.expected ? 'passed' : entry.skip && output === entry.skip ? 'skipped' : 'failed';
            const result = { file: entry.file, status };
            if (status !== 'passed') Object.assign(result, { actual: output, expected: entry.expected, stderr, error: error?.message });
            results.push(result);
            if (status === 'failed') console.log('FAIL ' + entry.file + ': ' + JSON.stringify(result));
            resolve();
        }));
    }
}
(async () => {
    await Promise.all(Array.from({ length: 8 }, worker));
    results.sort((a,b) => a.file.localeCompare(b.file));
    const summary = { node: process.version, examples: results.length, passed: results.filter(r => r.status === 'passed').length, skipped: results.filter(r => r.status === 'skipped').length, failed: results.filter(r => r.status === 'failed').length };
    fs.writeFileSync(path.join(__dirname, 'course-verification.json'), JSON.stringify({ ...summary, results }, null, 2) + '\n');
    console.log(JSON.stringify(summary));
    if (summary.failed) process.exitCode = 1;
})();
