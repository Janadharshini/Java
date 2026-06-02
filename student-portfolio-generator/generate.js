#!/usr/bin/env node
const fs = require('fs')
const path = require('path')

function usage() {
  console.log('Usage: spg <input.json> <output-dir>')
}

const args = process.argv.slice(2)
if (args.length < 2) {
  usage(); process.exit(1)
}

const [inputFile, outDir] = args
const data = JSON.parse(fs.readFileSync(inputFile, 'utf8'))

fs.mkdirSync(outDir, { recursive: true })

// copy CSS
const css = fs.readFileSync(path.join(__dirname, 'template', 'styles.css'), 'utf8')
fs.writeFileSync(path.join(outDir, 'styles.css'), css)

// render index.html
const tpl = fs.readFileSync(path.join(__dirname, 'template', 'index.html'), 'utf8')
const html = tpl.replace(/\{\{name\}\}/g, data.name || '')
  .replace(/\{\{email\}\}/g, data.email || '')
  .replace(/\{\{bio\}\}/g, data.bio || '')
  .replace(/\{\{skills\}\}/g, (data.skills||[]).map(s=>`<li>${s}</li>`).join('\n'))
  .replace(/\{\{projects\}\}/g, (data.projects||[]).map(p=>`<li><strong>${p.title}</strong> - ${p.description}</li>`).join('\n'))

fs.writeFileSync(path.join(outDir, 'index.html'), html)

console.log('Generated portfolio at', outDir)
