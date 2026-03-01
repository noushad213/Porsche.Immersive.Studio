const fs = require('fs');
const r = JSON.parse(fs.readFileSync('./lint.json', 'utf8'));
let out = '';
r.forEach(f => {
    const errs = f.messages.filter(m => m.severity === 2);
    if (errs.length > 0) {
        out += `\n${f.filePath}:\n`;
        errs.forEach(m => {
            out += `  Line ${m.line}: ${m.message}\n`;
        });
    }
});
fs.writeFileSync('lint-errors.txt', out, 'utf8');
