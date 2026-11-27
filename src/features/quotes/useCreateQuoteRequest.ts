import { useMutation } from '@tanstack/react-query'
import { createQuoteRequest } from './api'

export function useCreateQuoteRequest() {
  return useMutation({
    mutationFn: createQuoteRequest,
  })
}
