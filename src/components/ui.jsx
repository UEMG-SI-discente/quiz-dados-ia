import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '../config.js'

// Define o título da aba do navegador em cada página.
export function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | ${SITE.nome}` : `${SITE.nome} | ${SITE.curso}`
  }, [titulo])
}

const baseBotao =
  'inline-flex items-center justify-center gap-2 font-semibold px-5 py-2.5 rounded-full no-underline transition-colors disabled:opacity-45 disabled:cursor-not-allowed'

export const estiloBotao = {
  primario: `${baseBotao} bg-tinta text-white hover:bg-grade`,
  secundario: `${baseBotao} bg-folha text-tinta border-2 border-tinta py-2 hover:bg-grade-clara`,
  perigo: `${baseBotao} bg-folha text-erro border-2 border-erro py-2 hover:bg-erro-fundo`,
}

export function BotaoLink({ para, variante = 'primario', children }) {
  return (
    <Link to={para} className={estiloBotao[variante]}>
      {children}
    </Link>
  )
}

// Bloco branco: a "folha" sobre o papel de fundo.
export function Cartao({ children, className = '' }) {
  return <section className={`bg-folha border border-borda rounded-md p-5 sm:p-7 ${className}`}>{children}</section>
}

export function CabecalhoPagina({ titulo, descricao }) {
  return (
    <header className="mb-8 max-w-3xl">
      <h1 className="text-4xl sm:text-5xl font-bold">{titulo}</h1>
      {descricao && <p className="mt-3 text-suave text-lg">{descricao}</p>}
    </header>
  )
}

export function Aviso({ children }) {
  return (
    <div className="border-l-4 border-aviso bg-aviso-fundo text-aviso px-4 py-3 rounded-r-md text-sm">
      {children}
    </div>
  )
}

// Barra de percentual com o número escrito (não depende só da cor).
// A linha vertical marca a meta de acertos.
export function BarraPercentual({ valor, rotulo, meta }) {
  const abaixo = meta != null && valor < meta
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex-1 h-2.5 bg-grade-clara rounded-full" role="img" aria-label={`${rotulo}: ${valor}%`}>
        <div
          className={`h-full rounded-full ${abaixo ? 'bg-grade-media' : 'bg-tinta'}`}
          style={{ width: `${valor}%` }}
        />
        {meta != null && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -bottom-1 w-0.5 bg-grade"
            style={{ left: `${meta}%` }}
          />
        )}
      </div>
      <span className="w-12 text-right font-bold tabular-nums" aria-hidden="true">
        {valor}%
      </span>
    </div>
  )
}
