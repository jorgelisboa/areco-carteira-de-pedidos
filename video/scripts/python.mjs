import { homedir } from 'node:os'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
const bundled = resolve(homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python')
export const python = process.env.PYTHON_ARECO || (existsSync(bundled) ? bundled : 'python3')
