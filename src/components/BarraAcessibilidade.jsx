import { useAcessibilidade } from '../lib/acessibilidade.jsx'

const botao =
  'px-2.5 py-0.5 rounded-full border border-borda bg-folha text-tinta font-semibold hover:border-tinta disabled:opacity-40 disabled:cursor-not-allowed aria-pressed:bg-tinta aria-pressed:text-white aria-pressed:border-tinta'

export default function BarraAcessibilidade() {
  const a = useAcessibilidade()

  return (
    <div className="bg-papel border-b border-borda text-sm">
      <div
        role="group"
        aria-label="Opções de acessibilidade"
        className="max-w-5xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-end gap-2"
      >
        <span className="text-suave mr-1">Acessibilidade</span>
        <button type="button" className={botao} onClick={a.diminuir} disabled={!a.podeDiminuir}>
          A−<span className="apenas-leitor"> diminuir fonte</span>
        </button>
        <button type="button" className={botao} onClick={a.aumentar} disabled={!a.podeAumentar}>
          A+<span className="apenas-leitor"> aumentar fonte</span>
        </button>
        <button type="button" className={botao} onClick={a.alternarContraste} aria-pressed={a.contraste}>
          Alto contraste
        </button>
        {(a.escala !== 100 || a.contraste) && (
          <button type="button" className={botao} onClick={a.restaurar}>
            Restaurar
          </button>
        )}
      </div>
    </div>
  )
}
