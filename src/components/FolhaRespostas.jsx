// Tira no estilo da folha de respostas do Enade: uma bolha por questão da sessão.
// O estado vem escrito (✓, ✗, número) e não depende só da cor.

const ESTILO = {
  correta: 'bg-acerto border-acerto text-white',
  errada: 'bg-erro border-erro text-white',
  atual: 'bg-folha border-tinta border-[3px] text-tinta',
  pendente: 'bg-folha border-grade-media text-grade',
}

const SIMBOLO = { correta: '✓', errada: '✗' }

const DESCRICAO = {
  correta: 'acertou',
  errada: 'errou',
  atual: 'questão atual',
  pendente: 'ainda não respondida',
}

// Monta os itens a partir da sessão. "atual" só é usado durante o quiz.
export function itensDaSessao(sessao, buscarQuestao, indiceAtual = null) {
  return sessao.ids.map((id, i) => {
    const resposta = sessao.respostas[id]
    const q = buscarQuestao(id)
    let estado = 'pendente'
    if (resposta) estado = q && resposta === q.gabarito ? 'correta' : 'errada'
    else if (i === indiceAtual) estado = 'atual'
    return { id, numero: i + 1, estado, atual: i === indiceAtual }
  })
}

export default function FolhaRespostas({ itens, titulo = 'Folha de respostas', grande = false }) {
  return (
    <div>
      <p className="apenas-leitor">{titulo}</p>
      <ol className={`flex flex-wrap ${grande ? 'gap-x-3 gap-y-4' : 'gap-x-1.5 gap-y-2'}`}>
        {itens.map((item) => (
          <li
            key={item.id}
            className={`flex flex-col items-center ${grande ? 'w-10' : 'w-7'}`}
            aria-current={item.atual ? 'step' : undefined}
          >
            <span
              aria-hidden="true"
              className={`text-xs tabular-nums ${item.atual ? 'font-bold text-tinta' : 'text-suave'}`}
            >
              {item.numero}
            </span>
            <span
              aria-hidden="true"
              className={`bolha ${grande ? '' : 'bolha-pequena'} ${ESTILO[item.estado]}`}
            >
              {SIMBOLO[item.estado] ?? ''}
            </span>
            <span className="apenas-leitor">
              Questão {item.numero}: {DESCRICAO[item.estado]}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
