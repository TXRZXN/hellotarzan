import { describe, it, expect } from 'vitest'
import { GET } from '@/app/api/health/route'

describe('/api/health route handler', () => {
  it('returns 200 with service health status', async () => {
    const res = await GET()
    const json = await res.json()

    expect(res.status).toBe(200)
    expect(json.status).toBe('ok')
    expect(json.service).toBe('hellotarzan-portfolio')
    expect(json.timestamp).toBeDefined()
  })
})

