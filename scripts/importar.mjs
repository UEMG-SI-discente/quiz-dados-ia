// Converte a planilha de questões (exportada em CSV) para src/data/questoes.json.
//
// Como usar:
//   1. No Google Sheets: Arquivo > Fazer download > Valores separados por vírgula (.csv)
//   2. Salve o arquivo como dados/questoes.csv (ou informe outro caminho)
//   3. Rode: npm run importar            (ou: npm run importar -- caminho/arquivo.csv)
//   4. Rode: npm run validar
//
// As colunas da planilha estão em docs/planilha-modelo.csv.
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const entrada = resolve(process.argv[2] ?? 'dados/questoes.csv')
const saida = new URL('../src/data/questoes.json', import.meta.url)

// Leitor de CSV que aceita aspas, vírgulas e quebras de linha dentro das células.
function lerCsv(texto) {
  const linhas = []
  let linha = []
  let celula = ''
  let entreAspas = false
  const t = texto.replace(/^﻿/, '')

  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    if (entreAspas) {
      if (c === '"' && t[i + 1] === '"') {
        celula += '"'
        i++
      } else if (c === '"') entreAspas = false
      else celula += c
    } else if (c === '"') entreAspas = true
    else if (c === ',') {
      linha.push(celula)
      celula = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i++
      linha.push(celula)
      linhas.push(linha)
      linha = []
      celula = ''
    } else celula += c
  }
  if (celula !== '' || linha.length) {
    linha.push(celula)
    linhas.push(linha)
  }
  return linhas.filter((l) => l.some((c) => c.trim() !== ''))
}

const numero = (v) => (v && v.trim() !== '' ? Number(v) : null)
const sim = (v) => ['sim', 's', 'true', '1', 'x'].includes(String(v ?? '').trim().toLowerCase())

let texto
try {
  texto = await readFile(entrada, 'utf8')
} catch {
  console.error(`✗ Arquivo não encontrado: ${entrada}`)
  process.exit(1)
}

const [cabecalho, ...registros] = lerCsv(texto)
const col = Object.fromEntries(cabecalho.map((nome, i) => [nome.trim().toLowerCase(), i]))
const valor = (reg, nome) => (col[nome] === undefined ? '' : (reg[col[nome]] ?? '').trim())

const questoes = registros.map((reg) => {
  const alternativas = ['alt_a', 'alt_b', 'alt_c', 'alt_d', 'alt_e'].map((c) => valor(reg, c)).filter(Boolean)
  const q = {
    id: valor(reg, 'id'),
    origem: valor(reg, 'origem').toLowerCase(),
    prova: valor(reg, 'prova'),
    instituicao: valor(reg, 'instituicao'),
    ano: numero(valor(reg, 'ano')),
    numero: numero(valor(reg, 'numero')),
    assunto: valor(reg, 'assunto').toLowerCase(),
    dificuldade: valor(reg, 'dificuldade').toLowerCase(),
    enunciado: valor(reg, 'enunciado'),
    alternativas,
    gabarito: valor(reg, 'gabarito').toUpperCase(),
    explicacao: valor(reg, 'explicacao'),
  }
  const referencia = valor(reg, 'referencia')
  if (referencia) q.referencia = referencia
  const imagem = valor(reg, 'imagem')
  if (imagem) q.imagem = { arquivo: imagem, descricao: valor(reg, 'imagem_descricao') }
  if (sim(valor(reg, 'provisoria'))) q.provisoria = true
  return q
})

await writeFile(saida, JSON.stringify(questoes, null, 2) + '\n', 'utf8')
console.log(`✓ ${questoes.length} questões importadas para src/data/questoes.json`)
console.log('  Agora rode: npm run validar')
