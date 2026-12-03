// Histórico de desempenho do aluno, salvo só no navegador dele (localStorage).
// Nenhum dado sai do computador ou celular do aluno.
import { armazenamentoLocal } from './armazenamento.js'
import { buscarQuestao } from './questoes.js'

const CHAVE = 'quiz-dados-ia:historico'
const LIMITE = 50

export function lerHistorico() {
  const lista = armazenamentoLocal.ler(CHAVE, [])
  return Array.isArray(lista) ? lista : []
}

// Resume uma sessão: total, acertos e desempenho por assunto.
export function resumirSessao(sessao) {
  const porAssunto = {}
  let acertos = 0
  const erradas = []

  for (const id of sessao.ids) {
    const q = buscarQuestao(id)
    const resposta = sessao.respostas[id]
    if (!q || !resposta) continue
    const acertou = resposta === q.gabarito
    if (acertou) acertos++
    else erradas.push(id)
    porAssunto[q.assunto] ??= { respondidas: 0, acertos: 0 }
    porAssunto[q.assunto].respondidas++
    if (acertou) porAssunto[q.assunto].acertos++
  }

  const respondidas = Object.keys(sessao.respostas).length
  return { data: new Date().toISOString(), respondidas, acertos, porAssunto, erradas }
}

export function registrarSessao(resumo) {
  const lista = [resumo, ...lerHistorico()].slice(0, LIMITE)
  armazenamentoLocal.gravar(CHAVE, lista)
}

export function apagarHistorico() {
  armazenamentoLocal.remover(CHAVE)
}

// Soma todas as sessões por assunto.
export function totalPorAssunto(historico) {
  const total = {}
  for (const s of historico) {
    for (const [assunto, v] of Object.entries(s.porAssunto ?? {})) {
      total[assunto] ??= { respondidas: 0, acertos: 0 }
      total[assunto].respondidas += v.respondidas
      total[assunto].acertos += v.acertos
    }
  }
  return total
}

export function percentual(acertos, respondidas) {
  return respondidas ? Math.round((acertos / respondidas) * 100) : 0
}
