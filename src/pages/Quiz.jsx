import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ASSUNTOS, DIFICULDADES } from '../config.js'
import { LETRAS, buscarQuestao, textoFonte } from '../lib/questoes.js'
import { lerSessao, salvarSessao } from '../lib/sessao.js'
import { registrarSessao, resumirSessao } from '../lib/historico.js'
import SeloOrigem from '../components/SeloOrigem.jsx'
import FolhaRespostas, { itensDaSessao } from '../components/FolhaRespostas.jsx'
import TextoFormatado from '../components/TextoFormatado.jsx'
import { Aviso, BotaoLink, Cartao, estiloBotao, useTitulo } from '../components/ui.jsx'

// Cada alternativa é uma linha da folha de respostas: a letra fica dentro da bolha,
// que é "preenchida" ao marcar. O rádio verdadeiro continua lá para teclado e leitor de tela.
function Alternativa({ letra, texto, questao, escolhida, respondida, aoEscolher }) {
  const correta = letra === questao.gabarito
  const marcada = escolhida === letra

  let linha = 'border-transparent hover:bg-grade-clara/60 cursor-pointer'
  let bolha = ''
  let marca = null
  if (respondida && correta) {
    linha = 'border-acerto bg-acerto-fundo'
    bolha = 'bg-acerto border-acerto text-white'
    marca = <span className="text-acerto font-bold text-sm">✓ Alternativa correta</span>
  } else if (respondida && marcada) {
    linha = 'border-erro bg-erro-fundo'
    bolha = 'bg-erro border-erro text-white'
    marca = <span className="text-erro font-bold text-sm">✗ Sua resposta</span>
  } else if (respondida) {
    linha = 'border-transparent text-suave'
    bolha = 'opacity-60'
  } else if (marcada) {
    linha = 'border-tinta bg-grade-clara/60 cursor-pointer'
  }

  return (
    <label className={`flex items-start gap-4 rounded-md border-2 px-3 py-3 ${linha}`}>
      <input
        type="radio"
        name={`questao-${questao.id}`}
        value={letra}
        checked={marcada}
        disabled={respondida}
        onChange={() => aoEscolher(letra)}
        className="campo-oculto"
      />
      <span className={`bolha ${bolha}`} aria-hidden="true">
        {letra}
      </span>
      <span className="flex-1 min-w-0 pt-1">
        <span className="apenas-leitor">Alternativa {letra}: </span>
        <TextoFormatado texto={texto} espaco="space-y-2" />
        {marca && <span className="block mt-1">{marca}</span>}
      </span>
    </label>
  )
}

export default function Quiz() {
  useTitulo('Questões')
  const navegar = useNavigate()
  const [sessao, setSessao] = useState(() => lerSessao())
  const retorno = useRef(null)

  const id = sessao?.ids[sessao.indice]
  const questao = id ? buscarQuestao(id) : null
  const respostaSalva = questao ? sessao.respostas[questao.id] : null
  const respondida = Boolean(respostaSalva)
  const [escolhida, setEscolhida] = useState(respostaSalva ?? null)

  if (!sessao || sessao.finalizada || !questao) {
    return (
      <Cartao className="max-w-2xl">
        <h1 className="text-3xl font-bold">Nenhuma sessão em andamento</h1>
        <p className="mt-2 text-suave">Escolha os assuntos e comece uma nova sessão de estudo.</p>
        <div className="mt-5">
          <BotaoLink para="/estudar">Montar uma sessão</BotaoLink>
        </div>
      </Cartao>
    )
  }

  const total = sessao.ids.length
  const numero = sessao.indice + 1
  const ultima = numero === total
  const acertou = respostaSalva === questao.gabarito
  const respondidas = Object.keys(sessao.respostas).length

  function atualizar(nova) {
    salvarSessao(nova)
    setSessao(nova)
  }

  function confirmar(e) {
    e.preventDefault()
    if (!escolhida) return
    atualizar({ ...sessao, respostas: { ...sessao.respostas, [questao.id]: escolhida } })
    setTimeout(() => retorno.current?.focus(), 0)
  }

  // Ao trocar de questão, limpa a seleção (ou mostra a resposta já dada).
  function irPara(indice) {
    setEscolhida(sessao.respostas[sessao.ids[indice]] ?? null)
    atualizar({ ...sessao, indice })
  }

  function finalizar() {
    const resumo = resumirSessao(sessao)
    if (resumo.respondidas > 0) registrarSessao(resumo)
    atualizar({ ...sessao, finalizada: true, resumo })
    navegar('/resultado')
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-display text-2xl font-bold">
            Questão {numero} <span className="text-suave font-semibold">de {total}</span>
          </p>
          <button
            type="button"
            onClick={finalizar}
            className="text-sm text-suave underline decoration-grade underline-offset-3 hover:text-tinta"
          >
            Encerrar sessão
          </button>
        </div>
        <p className="text-suave">
          {ASSUNTOS[questao.assunto]}, dificuldade {DIFICULDADES[questao.dificuldade].toLowerCase()}
        </p>
        <FolhaRespostas
          itens={itensDaSessao(sessao, buscarQuestao, sessao.indice)}
          titulo={`Folha de respostas: ${respondidas} de ${total} questões respondidas`}
        />
      </div>

      {questao.provisoria && (
        <Aviso>
          <strong>Questão de exemplo provisória.</strong> Ela serve para testar o quiz e será substituída por uma
          questão real.
        </Aviso>
      )}

      <Cartao>
        <article aria-labelledby="enunciado">
          <SeloOrigem questao={questao} />
          <h1 id="enunciado" className="apenas-leitor">
            Questão {numero}
          </h1>
          <TextoFormatado
            texto={questao.enunciado}
            imagem={questao.imagem}
            className="mt-5 text-lg leading-relaxed"
          />

          <form onSubmit={confirmar} className="mt-6">
            <fieldset>
              <legend className="apenas-leitor">Alternativas</legend>
              <div className="space-y-1.5 -mx-3">
                {questao.alternativas.map((texto, i) => (
                  <Alternativa
                    key={LETRAS[i]}
                    letra={LETRAS[i]}
                    texto={texto}
                    questao={questao}
                    escolhida={escolhida}
                    respondida={respondida}
                    aoEscolher={setEscolhida}
                  />
                ))}
              </div>
            </fieldset>

            {!respondida && (
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                <button type="submit" className={estiloBotao.primario} disabled={!escolhida}>
                  Confirmar resposta
                </button>
                {!escolhida && <p className="text-sm text-suave">Marque uma alternativa para confirmar.</p>}
              </div>
            )}
          </form>
        </article>
      </Cartao>

      {respondida && (
        <section
          ref={retorno}
          tabIndex={-1}
          aria-labelledby="titulo-retorno"
          className={`bg-folha rounded-md border border-borda border-l-[6px] p-5 sm:p-7 focus:outline-none ${
            acertou ? 'border-l-acerto' : 'border-l-erro'
          }`}
        >
          <h2 id="titulo-retorno" className={`text-2xl sm:text-3xl font-bold ${acertou ? 'text-acerto' : 'text-erro'}`}>
            {acertou ? '✓ Você acertou.' : `✗ Você errou. A resposta certa é a ${questao.gabarito}.`}
          </h2>
          <h3 className="mt-5 text-lg font-bold">Por quê</h3>
          <TextoFormatado texto={questao.explicacao} className="mt-1 leading-relaxed" />
          <p className="mt-5 pt-4 border-t border-borda text-sm text-suave">
            <strong className="text-tinta">Fonte:</strong> {textoFonte(questao)}.
            {questao.referencia && (
              <>
                {' '}
                <a href={questao.referencia} target="_blank" rel="noreferrer">
                  Ver prova original<span className="apenas-leitor"> (abre em nova aba)</span>
                </a>
              </>
            )}
          </p>
        </section>
      )}

      <div className="flex flex-wrap gap-3 justify-between">
        <button
          type="button"
          className={estiloBotao.secundario}
          onClick={() => irPara(sessao.indice - 1)}
          disabled={sessao.indice === 0}
        >
          Questão anterior
        </button>
        {respondida &&
          (ultima ? (
            <button type="button" className={estiloBotao.primario} onClick={finalizar}>
              Ver resultado
            </button>
          ) : (
            <button type="button" className={estiloBotao.primario} onClick={() => irPara(sessao.indice + 1)}>
              Próxima questão
            </button>
          ))}
      </div>
    </div>
  )
}
