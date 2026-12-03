// Preferências de acessibilidade: tamanho da fonte e alto contraste.
// Salvas no navegador para valer nas próximas visitas.
import { createContext, useContext, useEffect, useState } from 'react'
import { armazenamentoLocal } from './armazenamento.js'

const CHAVE = 'quiz-dados-ia:acessibilidade'
export const ESCALAS = [100, 112, 125, 140]

const Contexto = createContext(null)

export function AcessibilidadeProvider({ children }) {
  const [prefs, setPrefs] = useState(() =>
    armazenamentoLocal.ler(CHAVE, { escala: 100, contraste: false }),
  )

  useEffect(() => {
    const html = document.documentElement
    html.style.fontSize = `${prefs.escala}%`
    html.classList.toggle('contraste', prefs.contraste)
    armazenamentoLocal.gravar(CHAVE, prefs)
  }, [prefs])

  const indice = Math.max(0, ESCALAS.indexOf(prefs.escala))
  const valor = {
    ...prefs,
    podeAumentar: indice < ESCALAS.length - 1,
    podeDiminuir: indice > 0,
    aumentar: () => setPrefs((p) => ({ ...p, escala: ESCALAS[Math.min(indice + 1, ESCALAS.length - 1)] })),
    diminuir: () => setPrefs((p) => ({ ...p, escala: ESCALAS[Math.max(indice - 1, 0)] })),
    alternarContraste: () => setPrefs((p) => ({ ...p, contraste: !p.contraste })),
    restaurar: () => setPrefs({ escala: 100, contraste: false }),
  }

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useAcessibilidade() {
  return useContext(Contexto)
}
