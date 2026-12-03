import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ASSUNTOS, DIFICULDADES } from '../config.js'
import { embaralhar, filtrarQuestoes } from '../lib/questoes.js'
import { criarSessao, lerSessao } from '../lib/sessao.js'
import { BotaoLink, CabecalhoPagina, estiloBotao, useTitulo } from '../components/ui.jsx'

const QUANTIDADES = [5, 10, 20, 0] // 0 = todas

const opcao =
  'flex items-start gap-3 rounded-md border-2 border-borda bg-folha px-3 py-3 cursor-pointer hover:border-grade-media has-[:checked]:border-tinta'

function Grupo({ legenda, ajuda, children }) {
  return (
    <fieldset className="py-7 border-t border-borda first:border-t-0 first:pt-0 last:pb-0">
      {/* Legend flutuante: assim ela vira um bloco comum e pode ficar ao lado das opções. */}
      <legend className="float-left w-full md:w-52 text-xl font-bold mb-3 md:mb-0 md:pt-2.5">{legenda}</legend>
      <div className="clear-left md:clear-none md:ml-52">
        {ajuda && <p className="text-suave text-sm mb-3">{ajuda}</p>}
        {children}
      </div>
    </fieldset>
  )
}

function Caixas({ opcoes, marcados, aoMudar }) {
  const alternar = (chave) =>
    aoMudar(marcados.includes(chave) ? marcados.filter((c) => c !== chave) : [...marcados, chave])

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {Object.entries(opcoes).map(([chave, nome]) => (
        <label key={chave} className={opcao}>
          <input
            type="checkbox"
            className="campo-oculto"
            checked={marcados.includes(chave)}
            onChange={() => alternar(chave)}
          />
          <span aria-hidden="true" className="bolha bolha-pequena">
            {marcados.includes(chave) ? '✓' : ''}
          </span>
          <span className="font-semibold">{nome}</span>
        </label>
      ))}
    </div>
  )
}

export default function Estudar() {
  useTitulo('Estudar')
  const navegar = useNavigate()
  const [params] = useSearchParams()
  const assuntoInicial = params.get('assunto')

  const [assuntos, setAssuntos] = useState(
    assuntoInicial && ASSUNTOS[assuntoInicial] ? [assuntoInicial] : Object.keys(ASSUNTOS),
  )
  const [dificuldades, setDificuldades] = useState(Object.keys(DIFICULDADES))
  const [origem, setOrigem] = useState('todas')
  const [quantidade, setQuantidade] = useState(10)
  const sessaoAberta = lerSessao()
  const temSessaoAberta = sessaoAberta && !sessaoAberta.finalizada

  const disponiveis = useMemo(
    () => filtrarQuestoes({ assuntos, dificuldades, origem }),
    [assuntos, dificuldades, origem],
  )
  const semAssunto = assuntos.length === 0
  const semDificuldade = dificuldades.length === 0
  const total = semAssunto || semDificuldade ? 0 : disponiveis.length
  const vaoSer = quantidade === 0 ? total : Math.min(quantidade, total)

  function iniciar(e) {
    e.preventDefault()
    if (!vaoSer) return
    const ids = embaralhar(disponiveis)
      .slice(0, vaoSer)
      .map((q) => q.id)
    criarSessao(ids, { assuntos, dificuldades, origem })
    navegar('/quiz')
  }

  return (
    <div className="max-w-4xl">
      <CabecalhoPagina
        titulo="Monte sua sessão"
        descricao="As questões são sorteadas entre as que combinam com o que você marcar."
      />

      {temSessaoAberta && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 bg-folha border border-borda border-l-[6px] border-l-grade rounded-md px-5 py-4">
          <div>
            <h2 className="text-xl font-bold">Você tem uma sessão em andamento</h2>
            <p className="text-suave">
              {Object.keys(sessaoAberta.respostas).length} de {sessaoAberta.ids.length} questões respondidas.
            </p>
          </div>
          <BotaoLink para="/quiz" variante="secundario">
            Continuar sessão
          </BotaoLink>
        </div>
      )}

      <form onSubmit={iniciar}>
        <div className="bg-folha border border-borda rounded-md p-5 sm:p-7">
          <Grupo legenda="Assuntos">
            <Caixas opcoes={ASSUNTOS} marcados={assuntos} aoMudar={setAssuntos} />
          </Grupo>

          <Grupo legenda="Dificuldade">
            <Caixas opcoes={DIFICULDADES} marcados={dificuldades} aoMudar={setDificuldades} />
          </Grupo>

          <Grupo legenda="Origem">
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                ['todas', 'Todas as fontes', 'Enade, Poscomp, concursos, mestrado e questões do grupo'],
                ['enade', 'Somente Enade', 'Apenas questões de provas do Enade'],
              ].map(([valor, nome, ajuda]) => (
                <label key={valor} className={opcao}>
                  <input
                    type="radio"
                    name="origem"
                    value={valor}
                    className="campo-oculto"
                    checked={origem === valor}
                    onChange={() => setOrigem(valor)}
                  />
                  <span aria-hidden="true" className="bolha bolha-pequena" />
                  <span>
                    <span className="block font-semibold">{nome}</span>
                    <span className="block text-sm text-suave">{ajuda}</span>
                  </span>
                </label>
              ))}
            </div>
          </Grupo>

          <Grupo legenda="Quantidade">
            <div className="flex flex-wrap gap-2">
              {QUANTIDADES.map((n) => (
                <label
                  key={n}
                  className="cursor-pointer rounded-full border-2 border-borda bg-folha px-4 py-1.5 font-semibold tabular-nums hover:border-grade-media has-[:checked]:bg-tinta has-[:checked]:border-tinta has-[:checked]:text-white"
                >
                  <input
                    type="radio"
                    name="quantidade"
                    value={n}
                    className="campo-oculto"
                    checked={quantidade === n}
                    onChange={() => setQuantidade(n)}
                  />
                  {n === 0 ? 'Todas' : n}
                  <span className="apenas-leitor">{n === 0 ? ' as disponíveis' : ' questões'}</span>
                </label>
              ))}
            </div>
          </Grupo>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <button type="submit" className={estiloBotao.primario} disabled={!vaoSer}>
            Iniciar sessão
          </button>
          <p aria-live="polite" className="text-suave">
            {semAssunto
              ? 'Marque pelo menos um assunto.'
              : semDificuldade
                ? 'Marque pelo menos uma dificuldade.'
                : total === 0
                  ? 'Nenhuma questão combina com essas escolhas. Marque mais assuntos ou dificuldades.'
                  : `${total} ${total === 1 ? 'questão combina' : 'questões combinam'} com suas escolhas. A sessão terá ${vaoSer}.`}
          </p>
        </div>
      </form>
    </div>
  )
}
