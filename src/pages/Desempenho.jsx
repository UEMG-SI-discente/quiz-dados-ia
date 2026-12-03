import { useState } from 'react'
import { ASSUNTOS, META_ACERTO } from '../config.js'
import { apagarHistorico, lerHistorico, percentual, totalPorAssunto } from '../lib/historico.js'
import { BarraPercentual, BotaoLink, CabecalhoPagina, Cartao, estiloBotao, useTitulo } from '../components/ui.jsx'

const formatarData = (iso) =>
  new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })

export default function Desempenho() {
  useTitulo('Meu desempenho')
  const [historico, setHistorico] = useState(() => lerHistorico())
  const [confirmando, setConfirmando] = useState(false)

  const total = totalPorAssunto(historico)
  const respondidas = historico.reduce((s, h) => s + h.respondidas, 0)
  const acertos = historico.reduce((s, h) => s + h.acertos, 0)

  function apagar() {
    apagarHistorico()
    setHistorico([])
    setConfirmando(false)
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <CabecalhoPagina
        titulo="Meu desempenho"
        descricao="Seu histórico fica salvo apenas neste navegador. Nenhum dado é enviado para outro lugar."
      />

      {historico.length === 0 ? (
        <Cartao>
          <h2 className="text-2xl font-bold">Nenhuma sessão concluída ainda</h2>
          <p className="mt-2 text-suave">Conclua uma sessão de estudo e seus acertos por assunto aparecem aqui.</p>
          <div className="mt-5">
            <BotaoLink para="/estudar">Começar a estudar</BotaoLink>
          </div>
        </Cartao>
      ) : (
        <>
          <dl className="grid sm:grid-cols-3 bg-folha border border-borda rounded-md divide-y sm:divide-y-0 sm:divide-x divide-borda">
            {[
              ['Sessões concluídas', historico.length],
              ['Questões respondidas', respondidas],
              ['Aproveitamento geral', `${percentual(acertos, respondidas)}%`],
            ].map(([rotulo, valor]) => (
              <div key={rotulo} className="px-5 py-4 flex flex-col-reverse">
                <dt className="text-sm text-suave">{rotulo}</dt>
                <dd className="font-display text-4xl font-bold tabular-nums">{valor}</dd>
              </div>
            ))}
          </dl>

          <Cartao>
            <h2 className="text-2xl font-bold">Aproveitamento por assunto</h2>
            <p className="mt-1 mb-5 text-sm text-suave">A linha magenta marca a meta de {META_ACERTO}%.</p>
            <ul className="space-y-4">
              {Object.entries(ASSUNTOS).map(([chave, nome]) => {
                const v = total[chave]
                if (!v) {
                  return (
                    <li key={chave} className="flex justify-between gap-3">
                      <span className="font-semibold">{nome}</span>
                      <span className="text-suave text-sm">ainda não estudado</span>
                    </li>
                  )
                }
                const pct = percentual(v.acertos, v.respondidas)
                return (
                  <li key={chave}>
                    <div className="flex justify-between gap-3 mb-1">
                      <span className="font-semibold">
                        {nome}
                        {pct < META_ACERTO && (
                          <span className="ml-2 text-xs font-bold bg-aviso-fundo text-aviso px-2 py-0.5 rounded-sm">
                            revisar
                          </span>
                        )}
                      </span>
                      <span className="text-suave text-sm tabular-nums whitespace-nowrap">
                        {v.acertos} de {v.respondidas}
                      </span>
                    </div>
                    <BarraPercentual valor={pct} rotulo={nome} meta={META_ACERTO} />
                  </li>
                )
              })}
            </ul>
          </Cartao>

          <Cartao>
            <h2 className="text-2xl font-bold mb-3">Últimas sessões</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <caption className="apenas-leitor">Últimas sessões de estudo, da mais recente para a mais antiga</caption>
                <thead>
                  <tr className="border-b-2 border-tinta">
                    <th scope="col" className="py-2 pr-4">Data</th>
                    <th scope="col" className="py-2 pr-4">Acertos</th>
                    <th scope="col" className="py-2">Aproveitamento</th>
                  </tr>
                </thead>
                <tbody>
                  {historico.slice(0, 10).map((h) => (
                    <tr key={h.data} className="border-b border-borda">
                      <td className="py-2 pr-4">{formatarData(h.data)}</td>
                      <td className="py-2 pr-4 tabular-nums">
                        {h.acertos} de {h.respondidas}
                      </td>
                      <td className="py-2 tabular-nums">{percentual(h.acertos, h.respondidas)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Cartao>

          <div>
            {confirmando ? (
              <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Confirmar exclusão">
                <p className="font-medium">Apagar todo o histórico deste navegador?</p>
                <button type="button" className={estiloBotao.perigo} onClick={apagar}>
                  Sim, apagar
                </button>
                <button type="button" className={estiloBotao.secundario} onClick={() => setConfirmando(false)}>
                  Cancelar
                </button>
              </div>
            ) : (
              <button type="button" className={estiloBotao.perigo} onClick={() => setConfirmando(true)}>
                Apagar meu histórico
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
