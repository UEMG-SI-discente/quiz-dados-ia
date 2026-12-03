// Confere se todas as questões estão completas antes de publicar.
//
//   npm run validar              -> uso no dia a dia (aceita questões provisórias)
//   npm run validar:publicacao   -> usado no deploy da main (bloqueia provisórias)
//
// Se encontrar erro, o processo termina com código 1 e o GitHub Actions
// barra o pull request ou a publicação.
import { access, readFile } from 'node:fs/promises'

const ARQUIVO = new URL('../src/data/questoes.json', import.meta.url)
const publicacao = process.argv.includes('--publicacao')

// Mantenha estas listas iguais às de src/config.js.
const ORIGENS = ['enade', 'poscomp', 'concurso', 'mestrado', 'grupo']
const ASSUNTOS = ['banco-de-dados', 'sql', 'inteligencia-artificial', 'mineracao-decisao']
const DIFICULDADES = ['facil', 'media', 'dificil']
const LETRAS = ['A', 'B', 'C', 'D', 'E']

const erros = []
const avisos = []

let questoes
try {
  questoes = JSON.parse(await readFile(ARQUIVO, 'utf8'))
} catch (e) {
  console.error(`✗ Não foi possível ler src/data/questoes.json: ${e.message}`)
  process.exit(1)
}

if (!Array.isArray(questoes) || questoes.length === 0) {
  console.error('✗ O arquivo de questões deve ser uma lista com pelo menos uma questão.')
  process.exit(1)
}

const vazio = (v) => v === undefined || v === null || String(v).trim() === ''
const ids = new Set()
const pendentes = []

questoes.forEach((q, i) => {
  const ref = q.id ? `"${q.id}"` : `posição ${i + 1}`
  const erro = (msg) => erros.push(`${ref}: ${msg}`)

  if (vazio(q.id)) erro('falta o campo "id".')
  else if (ids.has(q.id)) erro('"id" repetido.')
  else ids.add(q.id)

  if (!ORIGENS.includes(q.origem)) erro(`"origem" deve ser uma de: ${ORIGENS.join(', ')}.`)
  if (!ASSUNTOS.includes(q.assunto)) erro(`"assunto" deve ser um de: ${ASSUNTOS.join(', ')}.`)
  if (!DIFICULDADES.includes(q.dificuldade)) erro(`"dificuldade" deve ser uma de: ${DIFICULDADES.join(', ')}.`)

  for (const campo of ['prova', 'instituicao', 'enunciado', 'explicacao']) {
    if (vazio(q[campo])) erro(`falta o campo "${campo}".`)
  }

  // O PDF da AEC exige ano e número sempre que disponíveis.
  if (!q.provisoria) {
    if (vazio(q.ano)) erro('falta o "ano".')
    else if (!Number.isInteger(q.ano) || q.ano < 1990 || q.ano > 2100) erro('"ano" inválido.')
    if (['enade', 'poscomp'].includes(q.origem) && vazio(q.numero)) {
      erro('questões do Enade e do Poscomp precisam do "numero" da questão na prova.')
    }
  }

  if (!Array.isArray(q.alternativas) || q.alternativas.length < 2 || q.alternativas.length > 5) {
    erro('"alternativas" deve ter de 2 a 5 itens.')
  } else {
    q.alternativas.forEach((a, j) => {
      if (vazio(a)) erro(`alternativa ${LETRAS[j]} está vazia.`)
    })
    const validas = LETRAS.slice(0, q.alternativas.length)
    if (!validas.includes(q.gabarito)) erro(`"gabarito" deve ser uma das letras ${validas.join(', ')}.`)
  }

  if (q.imagem !== undefined) {
    if (vazio(q.imagem?.arquivo)) erro('"imagem" precisa do campo "arquivo" (caminho dentro de public/).')
    else pendentes.push(
      access(new URL(`../public/${q.imagem.arquivo}`, import.meta.url)).catch(() =>
        erro(`a imagem "public/${q.imagem.arquivo}" não existe.`),
      ),
    )
    if (vazio(q.imagem?.descricao)) erro('"imagem" precisa de "descricao": é o texto lido por leitores de tela.')
  }

  if (!vazio(q.explicacao) && String(q.explicacao).trim().length < 60) {
    avisos.push(`${ref}: a explicação está muito curta. Explique por que a resposta está certa e as outras não.`)
  }

  if (q.provisoria) {
    if (publicacao) erro('questão de exemplo provisória. Substitua por uma questão real antes de publicar.')
    else avisos.push(`${ref}: questão de exemplo provisória.`)
  }
})

await Promise.all(pendentes)

const totalEnade = questoes.filter((q) => q.origem === 'enade').length
if (totalEnade * 2 < questoes.length) {
  avisos.push(
    `Só ${totalEnade} de ${questoes.length} questões são do Enade. O PDF da AEC pede o Enade como fonte principal.`,
  )
}

for (const a of avisos) console.warn(`! ${a}`)
for (const e of erros) console.error(`✗ ${e}`)

if (erros.length) {
  console.error(`\n${erros.length} erro(s) encontrado(s). Corrija antes de continuar.`)
  process.exit(1)
}

console.log(`✓ ${questoes.length} questões válidas (${totalEnade} do Enade).`)
