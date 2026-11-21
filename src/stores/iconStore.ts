import { defineStore } from 'pinia'
import { Http } from '@/services/http/Http'

interface IconEntry {
  data: string | null
  ts: number
}

const TTL_SUCCESS = 7 * 24 * 60 * 60 * 1000
const TTL_FAILURE = 60 * 60 * 1000
const MAX_ENTRIES = 300
const MAX_PARALLEL = 6

const http = new Http()

const inflight = new Map<string, Promise<string | null>>()
const queue: Array<() => void> = []
let running = 0

function runLimited<T>(task: () => Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const start = () => {
      running++
      task()
        .then(resolve, reject)
        .finally(() => {
          running--
          queue.shift()?.()
        })
    }
    if (running < MAX_PARALLEL) start()
    else queue.push(start)
  })
}

async function toKey(url: string): Promise<string | null> {
  let host: string
  try {
    host = new URL(/^[a-z]+:\/\//i.test(url) ? url : `https://${url}`).hostname.toLowerCase()
  } catch {
    return null
  }
  host = host.replace(/^www\./, '')
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(host))
  return Array.from(new Uint8Array(buf))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

export const useIconStore = defineStore('iconStore', {
  state: () => ({
    icons: {} as Record<string, IconEntry>,
  }),

  actions: {
    isFresh(entry: IconEntry | undefined): entry is IconEntry {
      if (!entry) return false
      return Date.now() - entry.ts < (entry.data ? TTL_SUCCESS : TTL_FAILURE)
    },

    async getIcon(url: string | undefined): Promise<string | null> {
      if (!url) return null
      const key = await toKey(url)
      if (!key) return null

      const cached = this.icons[key]
      if (this.isFresh(cached)) return cached.data

      const running = inflight.get(key)
      if (running) return running

      const promise = runLimited(() => http.post<string>('api/icon', { url }))
        .then(res => res.data ?? null)
        .catch(() => null)
        .then(data => {
          this.icons[key] = { data, ts: Date.now() }
          this.prune()
          return data
        })
        .finally(() => inflight.delete(key))

      inflight.set(key, promise)
      return promise
    },

    prune() {
      const keys = Object.keys(this.icons)
      if (keys.length <= MAX_ENTRIES) return
      keys
        .sort((a, b) => this.icons[a]!.ts - this.icons[b]!.ts)
        .slice(0, keys.length - MAX_ENTRIES)
        .forEach(k => delete this.icons[k])
    },

    clear() {
      this.icons = {}
    },
  },

  persist: {
    pick: ['icons'],
  },
})
