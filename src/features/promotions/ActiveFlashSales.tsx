'use client'

import { useActiveFlashSales } from './useActiveFlashSales'
import { FlashSaleSection } from './FlashSaleSection'

export function ActiveFlashSales() {
  const { data } = useActiveFlashSales()

  if (!data || data.length === 0) {
    return null
  }

  return (
    <div id="flash" className="flex scroll-mt-40 flex-col gap-6">
      {data.map((flashSale) => (
        <FlashSaleSection key={flashSale.id} flashSale={flashSale} />
      ))}
    </div>
  )
}
