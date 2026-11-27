import { afterEach, describe, expect, it, vi } from 'vitest'
import { apiFetch, ApiError } from './apiClient'

describe('apiFetch', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns parsed JSON on success', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ hello: 'world' }),
    })
    vi.stubGlobal('fetch', fetchMock)

    const result = await apiFetch<{ hello: string }>('/ping')

    expect(result).toEqual({ hello: 'world' })
  })

  it('returns undefined for a 204 No Content response without parsing JSON', async () => {
    const json = vi.fn()
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 204, json })
    vi.stubGlobal('fetch', fetchMock)

    const result = await apiFetch('/logout', { method: 'POST' })

    expect(result).toBeUndefined()
    expect(json).not.toHaveBeenCalled()
  })

  it('throws ApiError with the parsed body on a 422 validation error', async () => {
    const errorBody = { message: 'The given data was invalid.', errors: { email: ['Invalid email'] } }
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 422,
      json: async () => errorBody,
    })
    vi.stubGlobal('fetch', fetchMock)

    await expect(apiFetch('/orders', { method: 'POST', body: {} })).rejects.toMatchObject({
      status: 422,
      body: errorBody,
    })
    await expect(apiFetch('/orders', { method: 'POST', body: {} })).rejects.toBeInstanceOf(ApiError)
  })

  it('only sets the Authorization header when a token is passed', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({}),
    })
    vi.stubGlobal('fetch', fetchMock)

    await apiFetch('/public')
    let [, init] = fetchMock.mock.calls[0]
    expect(init.headers.Authorization).toBeUndefined()

    await apiFetch('/admin/me', { token: 'abc123' })
    ;[, init] = fetchMock.mock.calls[1]
    expect(init.headers.Authorization).toBe('Bearer abc123')
  })
})
