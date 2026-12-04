import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

export const video = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const root = resolve(video, '..')
export const media = resolve(video, 'public')
export const output = resolve(root, 'entrega')
export const work = resolve(video, '.work')
export const fps = 24
for (const dir of [media, output, work]) mkdirSync(dir, { recursive: true })
export function run(cmd, args, options = {}) {
  return execFileSync(cmd, args, { cwd: video, stdio: 'inherit', ...options })
}
