const modules = [];
function e(concept, code, output, lesson = concept) {
    return { concept, code, output: String(output), lesson };
}
function cases(id, title, edition, description, rows, options = {}) {
    if (rows.length !== 10) throw new Error(`${id}: expected 10 examples, got ${rows.length}`);
    modules.push({ id, title, edition, description, examples: rows.map(row => e(...row)), ...options });
}
module.exports = { modules, e, cases };
