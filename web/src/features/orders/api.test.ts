import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/lib/apiClient'
import { lookupOrder } from './api'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('lookupOrder', () => {
  it('calls the lookup endpoint with an encoded reference and phone', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      status: 200,
      ok: true,
      json: async () => ({ data: { reference: 'CMD-1' }, whatsapp_link: 'https://wa.me/1' }),
    })
    vi.stubGlobal('fetch', fetchMock)

    const result = await lookupOrder('CMD-1', '+225 07 07')

    const url = fetchMock.mock.calls[0][0] as string
    expect(url).toContain('/orders/lookup?')
    expect(url).toContain('reference=CMD-1')
    expect(url).toContain('phone=%2B225+07+07')
    expect(result.whatsapp_link).toBe('https://wa.me/1')
  })

  it('throws an ApiError on 404', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ status: 404, ok: false, json: async () => ({ message: 'Introuvable' }) }),
    )

    await expect(lookupOrder('X', '1')).rejects.toBeInstanceOf(ApiError)
  })
})
