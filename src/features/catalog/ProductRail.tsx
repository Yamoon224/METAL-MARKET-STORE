import type { CSSProperties, ReactNode } from 'react'

export interface ProductRailProps {
  id?: string
  title: ReactNode
  /** Header colour: a CSS colour, or "dark" for the fixed dark surface. Defaults to the accent. */
  color?: string
  action?: ReactNode
  children: ReactNode
}

export function ProductRail({ id, title, color, action, children }: ProductRailProps) {
  const headerStyle: CSSProperties | undefined =
    color && color !== 'dark' ? { background: color } : undefined
  const headerClass = color === 'dark' ? 'bg-header' : color ? '' : 'bg-accent-500'

  return (
    <section id={id} className="scroll-mt-40">
      <div
        className={`flex items-center justify-between rounded-t-2xl px-4 py-2.5 text-white ${headerClass}`}
        style={headerStyle}
      >
        <h2 className="font-display text-3xl font-bold leading-none">{title}</h2>
        {action}
      </div>
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-b-2xl border border-t-0 border-border bg-background p-3">
        {children}
      </div>
    </section>
  )
}

export function RailItem({ children }: { children: ReactNode }) {
  return <div className="w-44 flex-none snap-start sm:w-52 [&>article]:h-full">{children}</div>
}
