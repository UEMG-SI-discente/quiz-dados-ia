// Sessão de estudo em andamento (as questões sorteadas e as respostas).
// Fica no sessionStorage: sobrevive a um recarregamento da página,
// mas some ao fechar a aba.
import { armazenamentoSessao } from './armazenamento.js'

const CHAVE = 'quiz-dados-ia:sessao'

export function criarSessao(ids, filtros) {
  const sessao = {
    criadaEm: new Date().toISOString(),
    filtros,
    ids,
    indice: 0,
    respostas: {}, // { idQuestao: 'B' }
    finalizada: false,
  }
  armazenamentoSessao.gravar(CHAVE, sessao)
  return sessao
}

export function lerSessao() {
  return armazenamentoSessao.ler(CHAVE, null)
}

export function salvarSessao(sessao) {
  armazenamentoSessao.gravar(CHAVE, sessao)
}

export function apagarSessao() {
  armazenamentoSessao.remover(CHAVE)
}
