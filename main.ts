import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
for (const file of readdirSync('/input')) {
    const text = readFileSync('/input/' + file, 'utf8')
    writeFileSync('/output/' + file.slice(0, -2) + 'out', text.replace(/([^\n])([^\n])/gu, '$2$1'))
}
