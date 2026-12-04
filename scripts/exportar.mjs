// Gera a planilha (CSV) a partir das questões que já estão no site (src/data/questoes.json).
//
// Use quando quiser montar ou atualizar a planilha do grupo sem perder as questões atuais:
//   1. Rode: npm run exportar            (gera dados/questoes.csv)
//   2. No Google Sheets: Arquivo > Importar > Fazer upload > dados/questoes.csv
//   3. Acrescente as questões novas em linhas novas, sem apagar as existentes.
//   4. Baixe de volta em CSV, salve como dados/questoes.csv e rode: npm run importar
//
// O CSV sai com as mesmas colunas de docs/planilha-modelo.csv.
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const entrada = new URL('../src/data/questoes.json', import.meta.url)
const saida = resolve(process.argv[2] ?? 'dados/questoes.csv')

const COLUNAS = [
  'id', 'origem', 'prova', 'instituicao', 'ano', 'numero', 'assunto', 'dificuldade', 'enunciado',
  'alt_a', 'alt_b', 'alt_c', 'alt_d', 'alt_e', 'gabarito', 'explicacao', 'referencia',
  'imagem', 'imagem_descricao', 'provisoria',
]

// Toda célula vai entre aspas: assim vírgulas, aspas e quebras de linha do texto não quebram a planilha.
const celula = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`

const questoes = JSON.parse(await readFile(entrada, 'utf8'))

const linhas = questoes.map((q) => {
  const alt = q.alternativas ?? []
  const valores = {
    ...q,
    alt_a: alt[0], alt_b: alt[1], alt_c: alt[2], alt_d: alt[3], alt_e: alt[4],
    imagem: q.imagem?.arquivo,
    imagem_descricao: q.imagem?.descricao,
    provisoria: q.provisoria ? 'sim' : '',
  }
  return COLUNAS.map((c) => celula(valores[c])).join(',')
})

// O "﻿" no início faz o Excel reconhecer os acentos; o Google Sheets e o importar ignoram.
await writeFile(saida, '﻿' + [COLUNAS.join(','), ...linhas].join('\r\n') + '\r\n', 'utf8')
console.log(`✓ ${questoes.length} questões exportadas para ${saida}`)
