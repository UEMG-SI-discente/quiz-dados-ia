import { useNavigate } from 'react-router-dom'
import { ASSUNTOS, META_ACERTO, SITE } from '../config.js'
import { buscarQuestao, textoOrigem } from '../lib/questoes.js'
import { lerSessao, criarSessao } from '../lib/sessao.js'
import { percentual } from '../lib/historico.js'
import FolhaRespostas, { itensDaSessao } from '../components/FolhaRespostas.jsx'
import { BarraPercentual, BotaoLink, Cartao, estiloBotao, useTitulo } from '../components/ui.jsx'

export default function Resultado() {
  useTitulo('Resultado')
  const navegar = useNavigate()
  const sessao = lerSessao()
  const resumo = sessao?.finalizada ? sessao.resumo : null

  if (!resumo || resumo.respondidas === 0) {
    return (
      <Cartao className="max-w-2xl">
        <h1 className="text-3xl font-bold">Nenhum resultado para mostrar</h1>
        <p className="mt-2 text-suave">Responda pelo menos uma questão para ver o resultado da sessão.</p>
        <div className="mt-5">
          <BotaoLink para="/estudar">Montar uma sessão</BotaoLink>
        </div>
      </Cartao>
    )
  }

  const geral = percentual(resumo.acertos, resumo.respondidas)
  const semResposta = sessao.ids.length - resumo.respondidas
  const assuntos = Object.entries(resumo.porAssunto).map(([chave, v]) => ({
    chave,
    nome: ASSUNTOS[chave] ?? chave,
    ...v,
    pct: percentual(v.acertos, v.respondidas),
  }))
  const revisar = assuntos.filter((a) => a.pct < META_ACERTO).sort((a, b) => a.pct - b.pct)

  function refazerErradas() {
    criarSessao(resumo.erradas, sessao.filtros)
    navegar('/quiz')
  }

  return (
    <div className="space-y-10 max-w-4xl">
      <header>
        <h1 className="text-4xl sm:text-5xl font-bold">
          Você acertou {resumo.acertos} de {resumo.respondidas}
        </h1>
        <p className="mt-3 text-lg text-suave">
          {geral}% de aproveitamento nesta sessão.
          {semResposta > 0 &&
            ` Você encerrou antes do fim e ${semResposta === 1 ? 'uma questão ficou' : `${semResposta} questões ficaram`} sem resposta.`}
        </p>
      </header>

      <section aria-labelledby="titulo-folha" className="bg-folha border-2 border-grade-media rounded-md overflow-hidden">
        <h2 id="titulo-folha" className="bg-grade-clara text-grade text-lg font-bold px-5 py-3">
          Sua folha de respostas corrigida
        </h2>
        <div className="p-5">
          <FolhaRespostas itens={itensDaSessao(sessao, buscarQuestao)} titulo="Questões da sessão" grande />
          <p className="mt-4 text-sm text-suave">
            <span aria-hidden="true">✓</span> acerto, <span aria-hidden="true">✗</span> erro, bolha vazia: sem
            resposta.
          </p>
        </div>
      </section>

      <div className="grid gap-10 md:grid-cols-2">
        <section aria-labelledby="titulo-revisar">
          <h2 id="titulo-revisar" className="text-2xl font-bold">
            O que estudar agora
          </h2>
          {revisar.length ? (
            <>
              <p className="mt-2">
                Você ficou abaixo de {META_ACERTO}% de acertos em{' '}
                {revisar.length === 1 ? 'um assunto' : `${revisar.length} assuntos`}:
              </p>
              <ul className="mt-3 space-y-2">
                {revisar.map((a) => (
                  <li key={a.chave} className="flex items-center gap-3">
                    <span aria-hidden="true" className="bolha bolha-pequena border-grade text-grade">
                      !
                    </span>
                    <span>
                      <strong>{a.nome}</strong> ({a.pct}%)
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-2">
              Você passou de {META_ACERTO}% em todos os assuntos desta sessão. Experimente uma dificuldade maior.
            </p>
          )}
        </section>

        <section aria-labelledby="titulo-assunto">
          <h2 id="titulo-assunto" className="text-2xl font-bold">
            Por assunto
          </h2>
          <p className="mt-1 text-sm text-suave">A linha magenta marca a meta de {META_ACERTO}%.</p>
          <ul className="mt-4 space-y-4">
            {assuntos.map((a) => (
              <li key={a.chave}>
                <div className="flex justify-between gap-3 mb-1">
                  <span className="font-semibold">{a.nome}</span>
                  <span className="text-suave text-sm tabular-nums whitespace-nowrap">
                    {a.acertos} de {a.respondidas}
                  </span>
                </div>
                <BarraPercentual valor={a.pct} rotulo={a.nome} meta={META_ACERTO} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      {resumo.erradas.length > 0 && (
        <section aria-labelledby="titulo-erradas" className="border-t border-borda pt-8">
          <h2 id="titulo-erradas" className="text-2xl font-bold">
            Questões que você errou
          </h2>
          <ul className="mt-3 divide-y divide-borda">
            {resumo.erradas.map((id) => {
              const q = buscarQuestao(id)
              return (
                q && (
                  <li key={id} className="py-2.5 flex flex-wrap justify-between gap-x-4">
                    <span className="font-semibold">{ASSUNTOS[q.assunto]}</span>
                    <span className="text-suave">{textoOrigem(q)}</span>
                  </li>
                )
              )
            })}
          </ul>
        </section>
      )}

      <div className="flex flex-wrap gap-3">
        {resumo.erradas.length > 0 && (
          <button type="button" className={estiloBotao.primario} onClick={refazerErradas}>
            Refazer as que errei
          </button>
        )}
        <BotaoLink para="/estudar" variante={resumo.erradas.length ? 'secundario' : 'primario'}>
          Nova sessão
        </BotaoLink>
        <BotaoLink para="/desempenho" variante="secundario">
          Meu desempenho geral
        </BotaoLink>
      </div>

      {SITE.formularioAvaliacao && (
        <p className="text-suave">
          Sua opinião ajuda a melhorar o quiz:{' '}
          <a href={SITE.formularioAvaliacao} target="_blank" rel="noreferrer">
            avalie o quiz<span className="apenas-leitor"> (abre em nova aba)</span>
          </a>
          .
        </p>
      )}
    </div>
  )
}
