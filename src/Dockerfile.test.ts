import dockerfile from '../Dockerfile?raw'
import { describe, expect, it } from 'vitest'

// Check the shipped build recipe; container startup and HTTP are exercised by CI.
const instructions = dockerfile
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line !== '' && !line.startsWith('#'))

const froms = instructions.flatMap((line, index) => /^FROM\s/i.test(line) ? [index] : [])
const runtime = instructions.slice(froms.at(-1))

describe('финальный образ dev-pony (SCRUM-78)', () => {
  it('использует закреплённый nginx на Alpine 3.24 вместо уязвимого старого образа', () => {
    expect(froms).toHaveLength(2)
    expect(runtime[0]).toBe('FROM nginx/nginx-unprivileged:1.30.9-alpine3.24')
  })

  it('обновляет пакеты Alpine с временными правами root до копирования файлов сайта', () => {
    const root = runtime.indexOf('USER root')
    const upgrade = runtime.indexOf('RUN apk upgrade --no-cache')
    const copy = runtime.findIndex((line) => line.startsWith('COPY '))
    expect(root).toBeGreaterThan(0)
    expect(upgrade).toBeGreaterThan(root)
    expect(copy).toBeGreaterThan(upgrade)
  })

  it('возвращает пользователя 101 после обновления и не включает инструкции от root позже', () => {
    const upgrade = runtime.indexOf('RUN apk upgrade --no-cache')
    const users = runtime.filter((line) => /^USER\s/i.test(line))
    expect(upgrade).toBeGreaterThan(0)
    expect(users).toEqual(['USER root', 'USER 101'])
    expect(runtime.at(-2)).toBe('USER 101')
    expect(runtime.at(-1)).toBe('EXPOSE 8080')
  })

  it('переносит в runtime только собранную статику, без node_modules и исходников', () => {
    expect(runtime.filter((line) => line.startsWith('COPY '))).toEqual([
      'COPY nginx.conf /etc/nginx/conf.d/default.conf',
      'COPY --from=build /app/dist /usr/share/nginx/html',
    ])
    expect(runtime.some((line) => /^(?:RUN\s+npm|ADD\s)/i.test(line))).toBe(false)
  })
})
