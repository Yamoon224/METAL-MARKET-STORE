import { uuid } from '@/test/uuid'
import { describe, expect, it, vi } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { createTestQueryWrapper } from '@/test/queryClientWrapper'
import { useCategory } from './useCategory'
import * as apiClient from '@/lib/apiClient'

const category = { id: uuid(1), name: 'Fer & acier', slug: 'fer-acier', icon: '🔩', sort_order: 0, is_active: true }

describe('useCategory', () => {
  it('returns the matching category once categories load', async () => {
    vi.spyOn(apiClient, 'apiFetch').mockResolvedValueOnce({ data: [category] })

    const { Wrapper } = createTestQueryWrapper()
    const { result } = renderHook(() => useCategory('fer-acier'), { wrapper: Wrapper })

    await waitFor(() => expect(result.current.category).toEqual(category))
    expect(result.current.notFound).toBe(false)
  })

  it('reports not found when no category matches the slug', async () => {
    vi.spyOn(apiClient, 'apiFetch').mockResolvedValueOnce({ data: [category] })

    const { Wrapper } = createTestQueryWrapper()
    const { result } = renderHook(() => useCategory('inconnue'), { wrapper: Wrapper })

    await waitFor(() => expect(result.current.notFound).toBe(true))
  })
})
