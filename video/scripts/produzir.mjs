import { run, root } from './paths.mjs'
import { python } from './python.mjs'
for (const args of [['run','typecheck'],['run','lint'],['test'],['run','build']]) run('npm',args,{cwd:root})
run(process.execPath,['scripts/capturar.mjs'])
run(python,['scripts/conferir_pdf.py'])
run(process.execPath,['scripts/narrar.mjs'])
run(process.execPath,['scripts/render.mjs'])
run(process.execPath,['scripts/verificar.mjs'])
