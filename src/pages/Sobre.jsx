import { SITE } from '../config.js'
import { CabecalhoPagina, Cartao, useTitulo } from '../components/ui.jsx'

export default function Sobre() {
  useTitulo('Sobre')

  return (
    <div className="space-y-6 max-w-4xl">
      <CabecalhoPagina titulo="Sobre o projeto" />

      <Cartao className="space-y-3">
        <h2 className="text-2xl font-bold">Objetivo</h2>
        <p>
          Este quiz foi desenvolvido como {SITE.atividade} da disciplina {SITE.disciplina}, do curso de {SITE.curso}.
          O objetivo é oferecer uma ferramenta interativa e gratuita para estudo e revisão na área de{' '}
          <strong>Dados e Inteligência Computacional</strong>, usando principalmente questões do Enade.
        </p>
        <p>
          Ele faz parte de um conjunto de soluções desenvolvidas pela turma, uma para cada área do curso, que juntas
          podem formar um Banco Interativo de Estudos em Sistemas de Informação.
        </p>
      </Cartao>

      <div className="grid gap-6 md:grid-cols-2">
        <Cartao>
          <h2 className="text-2xl font-bold">Equipe</h2>
          <dl className="mt-3 space-y-2">
            <div>
              <dt className="text-sm text-suave">{SITE.grupo}</dt>
              <dd>
                <ul>
                  {SITE.integrantes.map((nome) => (
                    <li key={nome}>{nome}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-suave">Orientação</dt>
              <dd>{SITE.professora}</dd>
            </div>
          </dl>
        </Cartao>

        <Cartao>
          <h2 className="text-2xl font-bold">Como foi feito</h2>
          <ul className="mt-3 list-disc ml-5 space-y-1">
            <li>React, Vite e Tailwind CSS</li>
            <li>Hospedagem gratuita no GitHub Pages</li>
            <li>Sem servidor, sem banco de dados e sem login</li>
            <li>Seu histórico fica salvo só no seu navegador</li>
          </ul>
        </Cartao>
      </div>

      <Cartao className="space-y-3">
        <h2 className="text-2xl font-bold">Acessibilidade</h2>
        <ul className="list-disc ml-5 space-y-1">
          <li>Navegação completa pelo teclado, com foco sempre visível</li>
          <li>Compatível com leitores de tela</li>
          <li>Ajuste do tamanho da fonte e modo de alto contraste, no topo da página</li>
          <li>Tradução para Libras com o VLibras, no botão azul ao lado da tela</li>
          <li>Indicações de acerto e erro com texto e símbolo, não só com cor</li>
        </ul>
      </Cartao>

      {(SITE.repositorio || SITE.formularioAvaliacao) && (
        <Cartao className="space-y-2">
          <h2 className="text-2xl font-bold">Participe</h2>
          {SITE.formularioAvaliacao && (
            <p>
              Deixe sua avaliação e sugestões no{' '}
              <a href={SITE.formularioAvaliacao} target="_blank" rel="noreferrer">
                formulário de avaliação<span className="apenas-leitor"> (abre em nova aba)</span>
              </a>
              .
            </p>
          )}
          {SITE.repositorio && (
            <p>
              O código é aberto e pode ser continuado pelas próximas turmas:{' '}
              <a href={SITE.repositorio} target="_blank" rel="noreferrer">
                repositório no GitHub<span className="apenas-leitor"> (abre em nova aba)</span>
              </a>
              .
            </p>
          )}
        </Cartao>
      )}
    </div>
  )
}
