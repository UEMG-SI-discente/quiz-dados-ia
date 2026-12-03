import dados from '../data/questoes.json'
import { ORIGENS } from '../config.js'

export const LETRAS = ['A', 'B', 'C', 'D', 'E']

export const questoes = dados

export function buscarQuestao(id) {
  return questoes.find((q) => q.id === id)
}

// Filtra pelas escolhas do aluno. Lista vazia = sem filtro naquele campo.
export function filtrarQuestoes({ assuntos = [], dificuldades = [], origem = 'todas' }) {
  return questoes.filter((q) => {
    if (assuntos.length && !assuntos.includes(q.assunto)) return false
    if (dificuldades.length && !dificuldades.includes(q.dificuldade)) return false
    if (origem === 'enade' && q.origem !== 'enade') return false
    return true
  })
}

export function embaralhar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

// Texto do selo/etiqueta que aparece em cima da questão.
// Ex.: "Enade 2021 · Questão 23", "Poscomp 2019 · Questão 41".
export function textoOrigem(q) {
  const partes = []
  if (q.origem === 'enade' || q.origem === 'poscomp') {
    partes.push(q.ano ? `${ORIGENS[q.origem]} ${q.ano}` : ORIGENS[q.origem])
    if (q.numero) partes.push(`Questão ${q.numero}`)
  } else if (q.origem === 'grupo') {
    partes.push(q.ano ? `${ORIGENS.grupo} · ${q.ano}` : ORIGENS.grupo)
  } else {
    partes.push(q.ano ? `${q.prova} ${q.ano}` : q.prova)
    if (q.numero) partes.push(`Questão ${q.numero}`)
  }
  return partes.join(' · ')
}

// Referência completa, usada no feedback e na página de Fontes.
export function textoFonte(q) {
  const partes = [q.prova, q.instituicao, q.ano, q.numero ? `questão ${q.numero}` : null]
  return partes.filter(Boolean).join(', ')
}
