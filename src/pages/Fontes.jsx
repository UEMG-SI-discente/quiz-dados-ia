import { ASSUNTOS, ORIGENS } from '../config.js'
import { questoes } from '../lib/questoes.js'
import { CabecalhoPagina, Cartao, useTitulo } from '../components/ui.jsx'

export default function Fontes() {
  useTitulo('Fontes')
  const contagem = Object.keys(ORIGENS)
    .map((o) => [o, questoes.filter((q) => q.origem === o).length])
    .filter(([, n]) => n > 0)

  return (
    <div className="space-y-6">
      <CabecalhoPagina
        titulo="Fontes das questões"
        descricao="Todas as questões do quiz, com a prova ou processo seletivo de origem, instituição responsável, ano e número. O Enade é a fonte principal."
      />

      <section aria-labelledby="titulo-resumo">
        <h2 id="titulo-resumo" className="apenas-leitor">
          Resumo por origem
        </h2>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {contagem.map(([origem, n]) => (
            <div key={origem} className="flex flex-col-reverse">
              <dt className="text-suave">{ORIGENS[origem]}</dt>
              <dd className="font-display text-4xl font-bold tabular-nums">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Cartao className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="text-left p-5 pb-3 font-display text-2xl font-bold">Lista completa</caption>
            <thead className="bg-grade-clara text-grade">
              <tr>
                {['Código', 'Origem', 'Prova', 'Instituição', 'Ano', 'Nº', 'Assunto', 'Gabarito'].map((c) => (
                  <th key={c} scope="col" className="px-4 py-2.5 whitespace-nowrap">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {questoes.map((q) => (
                <tr key={q.id} className="border-t border-borda align-top">
                  <td className="px-4 py-2.5 whitespace-nowrap font-mono text-sm">{q.id}</td>
                  <td className="px-4 py-2.5">
                    {ORIGENS[q.origem]}
                    {q.provisoria && <span className="block text-xs text-aviso font-semibold">exemplo provisório</span>}
                  </td>
                  <td className="px-4 py-2.5">{q.prova}</td>
                  <td className="px-4 py-2.5">{q.instituicao}</td>
                  <td className="px-4 py-2.5 tabular-nums">{q.ano ?? '—'}</td>
                  <td className="px-4 py-2.5 tabular-nums">{q.numero ?? '—'}</td>
                  <td className="px-4 py-2.5">{ASSUNTOS[q.assunto]}</td>
                  <td className="px-4 py-2.5 font-semibold">{q.gabarito}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Cartao>

      <p className="text-sm text-suave">
        As provas e os gabaritos do Enade são publicados pelo Inep. As questões do Poscomp são publicadas pela Sociedade
        Brasileira de Computação (SBC). As explicações das respostas foram elaboradas pelo grupo.
      </p>
    </div>
  )
}
