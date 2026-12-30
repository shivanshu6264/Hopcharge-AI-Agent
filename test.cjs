const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const html = fs.readFileSync(path.join(__dirname, 'Hopcharge.html'), 'utf8')
const [core, ui] = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1])
new vm.Script(ui)
const results = vm.runInNewContext(core + '\ntests()', {}, {timeout: 3000})
console.log(results.join('\n'))
if (!results.length || results.some(result => !result.startsWith('PASS '))) process.exitCode = 1
