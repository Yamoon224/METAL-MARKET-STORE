import { uuid } from '@/test/uuid'
import { describe, expect, it, vi } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { createTestQueryWrapper } from '@/test/queryClientWrapper'
import { useCategories } from './useCategories'
import * as apiClient from '@/lib/apiClient'

describe('useCategories', () => {
  it('fetches and unwraps the categories collection', async () => {
    const category = { id: uuid(1), name: 'Fer & acier', slug: 'fer-acier', icon: '🔩', sort_order: 0, is_active: true }
    vi.spyOn(apiClient, 'apiFetch').mockResolvedValueOnce({ data: [category] })

    const { Wrapper } = createTestQueryWrapper()
    const { result } = renderHook(() => useCategories(), { wrapper: Wrapper })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toEqual([category])
    expect(apiClient.apiFetch).toHaveBeenCalledWith('/categories')
  })
})
