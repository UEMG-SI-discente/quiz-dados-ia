// Mostra os textos das questões sem usar HTML vindo dos dados (seguro contra conteúdo malformado).
//
// Formatação aceita nos campos "enunciado", "alternativas" e "explicacao":
//   linha em branco        -> novo parágrafo
//   `código`               -> código no meio do texto
//   ``` ... ```            -> bloco de código (SQL, Prolog, modelos), respeitando espaços e quebras
//   | a | b |  (linhas)    -> tabela; a primeira linha é o cabeçalho.
//                             Uma linha "Tabela NOME" logo antes vira o título da tabela.
//   [figura]  (linha sozinha) -> lugar onde aparece a imagem da questão (campo "imagem")

function Linha({ texto }) {
  const partes = texto.split(/(`[^`]+`)/g)
  return partes.map((parte, i) =>
    parte.startsWith('`') && parte.endsWith('`') && parte.length > 1 ? (
      <code key={i}>{parte.slice(1, -1)}</code>
    ) : (
      <span key={i}>{parte}</span>
    ),
  )
}

export function TextoEmLinha({ texto }) {
  return <Linha texto={texto} />
}

const celulas = (linha) =>
  linha
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim())

// Quebra o texto em blocos: código, tabela ou parágrafo.
function separarBlocos(texto) {
  const blocos = []
  const linhas = texto.replace(/\r\n/g, '\n').split('\n')
  let paragrafo = []

  const fecharParagrafo = () => {
    if (paragrafo.length) blocos.push({ tipo: 'paragrafo', linhas: paragrafo })
    paragrafo = []
  }

  for (let i = 0; i < linhas.length; i++) {
    const linha = linhas[i]

    if (linha.trim().startsWith('```')) {
      fecharParagrafo()
      const codigo = []
      i++
      while (i < linhas.length && !linhas[i].trim().startsWith('```')) codigo.push(linhas[i++])
      blocos.push({ tipo: 'codigo', texto: codigo.join('\n') })
      continue
    }

    if (linha.trim().startsWith('|')) {
      // "Tabela NOME" na linha anterior vira legenda da tabela.
      let titulo = null
      if (paragrafo.length && /^Tabela\s+/i.test(paragrafo[paragrafo.length - 1])) {
        titulo = paragrafo.pop().replace(/^Tabela\s+/i, '')
      }
      fecharParagrafo()
      const tabela = []
      while (i < linhas.length && linhas[i].trim().startsWith('|')) {
        const c = celulas(linhas[i++])
        if (!c.every((x) => /^:?-{2,}:?$/.test(x))) tabela.push(c) // ignora a linha |---|---|
      }
      i--
      blocos.push({ tipo: 'tabela', titulo, cabecalho: tabela[0], linhas: tabela.slice(1) })
      continue
    }

    if (linha.trim() === '[figura]') {
      fecharParagrafo()
      blocos.push({ tipo: 'figura' })
      continue
    }

    if (linha.trim() === '') fecharParagrafo()
    else paragrafo.push(linha)
  }
  fecharParagrafo()
  return blocos
}

function Bloco({ bloco, imagem }) {
  if (bloco.tipo === 'figura') return imagem ? <FiguraQuestao imagem={imagem} /> : null

  if (bloco.tipo === 'codigo') {
    return (
      <pre className="bloco-codigo">
        <code>{bloco.texto}</code>
      </pre>
    )
  }

  if (bloco.tipo === 'tabela') {
    return (
      <div className="overflow-x-auto">
        <table className="tabela-questao">
          {bloco.titulo && <caption>{bloco.titulo}</caption>}
          <thead>
            <tr>
              {bloco.cabecalho.map((c, i) => (
                <th key={i} scope="col">
                  <Linha texto={c} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bloco.linhas.map((l, i) => (
              <tr key={i}>
                {l.map((c, j) => (
                  <td key={j}>
                    <Linha texto={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <p>
      {bloco.linhas.map((linha, j) => (
        <span key={j}>
          {j > 0 && <br />}
          <Linha texto={linha} />
        </span>
      ))}
    </p>
  )
}

// Se o texto não tiver a linha [figura], a imagem aparece no fim.
export default function TextoFormatado({ texto, imagem = null, className = '', espaco = 'space-y-3' }) {
  const blocos = separarBlocos(texto)
  if (imagem && !blocos.some((b) => b.tipo === 'figura')) blocos.push({ tipo: 'figura' })
  return (
    <div className={`${espaco} ${className}`}>
      {blocos.map((b, i) => (
        <Bloco key={i} bloco={b} imagem={imagem} />
      ))}
    </div>
  )
}

// Figura da questão (ex.: diagrama copiado da prova). A descrição em texto
// é obrigatória: é o que o leitor de tela lê no lugar da imagem.
export function FiguraQuestao({ imagem }) {
  const caminho = `${import.meta.env.BASE_URL}${imagem.arquivo}`
  return (
    <figure className="py-2">
      <a href={caminho} target="_blank" rel="noreferrer" className="block border border-borda rounded-md bg-white p-2">
        <img src={caminho} alt={imagem.descricao} className="w-full h-auto" loading="lazy" />
        <span className="apenas-leitor"> (abrir a figura em tamanho original, em nova aba)</span>
      </a>
      <figcaption className="mt-2 text-sm text-suave">
        Figura reproduzida da prova original. Toque na figura para ampliar.
      </figcaption>
    </figure>
  )
}
