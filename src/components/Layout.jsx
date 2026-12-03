import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE } from '../config.js'
import Logo from './Logo.jsx'
import BarraAcessibilidade from './BarraAcessibilidade.jsx'

const LINKS = [
  { para: '/', texto: 'Início', fim: true },
  { para: '/estudar', texto: 'Estudar' },
  { para: '/desempenho', texto: 'Meu desempenho' },
  { para: '/fontes', texto: 'Fontes' },
  { para: '/sobre', texto: 'Sobre' },
]

export default function Layout() {
  const local = useLocation()
  const principal = useRef(null)
  const primeiraVez = useRef(true)

  // A cada troca de página, leva o foco ao conteúdo (ajuda leitores de tela).
  useEffect(() => {
    window.scrollTo(0, 0)
    if (primeiraVez.current) {
      primeiraVez.current = false
      return
    }
    principal.current?.focus()
  }, [local.pathname])

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#conteudo"
        onClick={(e) => {
          e.preventDefault()
          principal.current?.focus()
        }}
        className="absolute left-2 -top-20 focus:top-2 z-50 bg-foco text-black font-semibold px-4 py-2 rounded no-underline"
      >
        Pular para o conteúdo
      </a>

      <BarraAcessibilidade />

      <header className="bg-folha border-b-2 border-grade">
        <div className="max-w-5xl mx-auto px-4 pt-4 flex flex-col md:flex-row md:items-end md:justify-between gap-x-8 gap-y-3">
          <div className="flex items-center gap-3 pb-1 md:pb-4">
            <Logo />
            <div className="min-w-0">
              <p className="font-display text-xl sm:text-2xl font-bold leading-tight tracking-tight">{SITE.nome}</p>
              <p className="text-sm text-suave">{SITE.curso}</p>
            </div>
          </div>
          <nav aria-label="Navegação principal" className="-mx-2 md:mx-0">
            <ul className="flex flex-wrap">
              {LINKS.map((l) => (
                <li key={l.para}>
                  <NavLink
                    to={l.para}
                    end={l.fim}
                    className={({ isActive }) =>
                      `block px-2 sm:px-3 py-3 md:pb-4 no-underline border-b-4 -mb-0.5 ${
                        isActive
                          ? 'border-grade font-bold text-tinta'
                          : 'border-transparent text-suave hover:text-tinta hover:border-grade-clara'
                      }`
                    }
                  >
                    {l.texto}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main
        id="conteudo"
        ref={principal}
        tabIndex={-1}
        className="flex-1 w-full max-w-5xl mx-auto px-4 py-10 focus:outline-none"
      >
        <Outlet />
      </main>

      <footer className="bg-tinta text-white/85 text-sm">
        <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row gap-5 sm:items-end sm:justify-between">
          <div className="space-y-1 max-w-2xl">
            <p className="font-display text-base font-bold text-white">
              {SITE.grupo}, {SITE.curso}
            </p>
            <p>{SITE.integrantes.join(', ')}</p>
            <p>
              {SITE.atividade} da disciplina {SITE.disciplina}, {SITE.ano}.
            </p>
          </div>
          {SITE.formularioAvaliacao && (
            <a
              href={SITE.formularioAvaliacao}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-block bg-white text-tinta font-semibold px-5 py-2.5 rounded-full no-underline hover:bg-grade-clara"
            >
              Avaliar o quiz
              <span className="apenas-leitor"> (abre em nova aba)</span>
            </a>
          )}
        </div>
      </footer>
    </div>
  )
}
