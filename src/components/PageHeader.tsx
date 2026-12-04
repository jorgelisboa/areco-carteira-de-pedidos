import type { ReactNode } from 'react'

export function PageHeader({ titulo, descricao, children }: { titulo: string; descricao?: string; children?: ReactNode }) {
  return <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
    <div><h1 className="text-2xl leading-8 font-semibold tracking-tight text-heading">{titulo}</h1>
      {descricao && <p className="mt-1 text-muted-foreground">{descricao}</p>}
    </div>
    {children}
  </header>
}
