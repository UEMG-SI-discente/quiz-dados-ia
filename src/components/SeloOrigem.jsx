import { textoOrigem } from '../lib/questoes.js'

// Selo em cima da questão. Enade: carimbo magenta em destaque. Outras fontes: etiqueta discreta.
export function Selo({ enade, children }) {
  if (enade) {
    return (
      <span className="etiqueta-origem inline-flex items-center gap-2 bg-grade text-white font-bold text-sm px-3 py-1 rounded-sm">
        {children}
      </span>
    )
  }
  return (
    <span className="etiqueta-origem inline-flex items-center border border-borda text-suave font-medium text-sm px-3 py-1 rounded-sm">
      {children}
    </span>
  )
}

export default function SeloOrigem({ questao }) {
  const enade = questao.origem === 'enade'
  return (
    <p>
      <Selo enade={enade}>
        <span className="apenas-leitor">{enade ? 'Questão do ' : 'Origem: '}</span>
        {textoOrigem(questao)}
      </Selo>
    </p>
  )
}
