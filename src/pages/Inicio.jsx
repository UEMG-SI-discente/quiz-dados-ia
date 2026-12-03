import { Link } from 'react-router-dom'
import { ASSUNTOS } from '../config.js'
import { questoes } from '../lib/questoes.js'
import { Selo } from '../components/SeloOrigem.jsx'
import { Aviso, BotaoLink, useTitulo } from '../components/ui.jsx'

const PASSOS = [
  ['Escolha o que estudar', 'Filtre por assunto, dificuldade e origem: só Enade ou todas as fontes.'],
  ['Marque sua resposta', 'Escolha uma alternativa e confirme. Não há limite de tempo.'],
  ['Leia a explicação', 'Veja a alternativa correta, por que ela está certa e de qual prova a questão veio.'],
  ['Veja o que revisar', 'No fim, confira seus acertos por assunto e refaça as que errou.'],
]

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`

export default function Inicio() {
  useTitulo(null)
  const porAssunto = Object.keys(ASSUNTOS).map((chave) => ({
    chave,
    nome: ASSUNTOS[chave],
    total: questoes.filter((q) => q.assunto === chave).length,
  }))
  const totalEnade = questoes.filter((q) => q.origem === 'enade').length
  const temProvisorias = questoes.some((q) => q.provisoria)

  return (
    <div className="space-y-16">
      <section aria-labelledby="titulo-inicio" className="grid gap-10 md:grid-cols-[1.25fr_1fr] md:items-center">
        <div>
          <h1 id="titulo-inicio" className="text-5xl sm:text-6xl font-extrabold tracking-tight">
            Dados e Inteligência Computacional
          </h1>
          <p className="mt-6 text-xl max-w-xl">
            Revise banco de dados, SQL, inteligência artificial, mineração de dados e apoio à decisão com questões
            comentadas, a maioria tirada de provas do Enade.
          </p>
          <p className="mt-3 text-suave max-w-xl">
            Também há questões do Poscomp, de concursos públicos, de seleções de mestrado e outras elaboradas pelo
            grupo. Toda questão mostra de onde veio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BotaoLink para="/estudar">Começar a estudar</BotaoLink>
            <BotaoLink para="/desempenho" variante="secundario">
              Ver meu desempenho
            </BotaoLink>
          </div>
        </div>

        <section
          aria-labelledby="titulo-assuntos"
          className="bg-folha border-2 border-grade-media rounded-md overflow-hidden"
        >
          <div className="bg-grade-clara px-5 py-3 flex flex-wrap items-baseline justify-between gap-x-3">
            <h2 id="titulo-assuntos" className="text-lg font-bold text-grade">
              Escolha um assunto
            </h2>
            <p className="text-sm text-grade">
              {plural(questoes.length, 'questão', 'questões')}, {totalEnade} do Enade
            </p>
          </div>
          <ul>
            {porAssunto.map((a) => (
              <li key={a.chave} className="border-t border-dashed border-grade-media/50 first:border-t-0">
                <Link
                  to={`/estudar?assunto=${a.chave}`}
                  className="group flex items-center gap-3 px-5 py-3.5 no-underline hover:bg-grade-clara/50"
                >
                  <span aria-hidden="true" className="bolha bolha-pequena group-hover:bg-tinta group-hover:border-tinta" />
                  <span className="flex-1 font-semibold group-hover:underline decoration-grade decoration-2 underline-offset-3">
                    {a.nome}
                  </span>
                  <span className="text-suave text-sm tabular-nums whitespace-nowrap">
                    {plural(a.total, 'questão', 'questões')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </section>

      {temProvisorias && (
        <Aviso>
          <strong>Versão em construção:</strong> algumas questões são exemplos provisórios e serão substituídas por
          questões reais do Enade e de outras fontes.
        </Aviso>
      )}

      <section aria-labelledby="titulo-como-usar">
        <h2 id="titulo-como-usar" className="text-3xl font-bold mb-6">
          Como funciona
        </h2>
        <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {PASSOS.map(([titulo, texto], i) => (
            <li key={titulo} className="flex gap-3">
              <span aria-hidden="true" className="bolha marcada">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold">{titulo}</h3>
                <p className="text-suave mt-1">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="titulo-selos" className="border-t border-borda pt-10">
        <h2 id="titulo-selos" className="text-3xl font-bold mb-6">
          De onde vem cada questão
        </h2>
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div>
            <dt>
              <Selo enade>Enade 2021 · Questão 23</Selo>
            </dt>
            <dd className="mt-2 text-suave">
              Questões do Enade levam este selo, com o ano da prova e o número da questão.
            </dd>
          </div>
          <div>
            <dt>
              <Selo>Poscomp 2019 · Questão 41</Selo>
            </dt>
            <dd className="mt-2 text-suave">
              Questões de outras fontes (Poscomp, concursos, mestrado ou elaboradas pelo grupo) levam uma etiqueta
              discreta. A lista completa está em <Link to="/fontes">Fontes</Link>.
            </dd>
          </div>
        </dl>
      </section>

    </div>
  )
}
