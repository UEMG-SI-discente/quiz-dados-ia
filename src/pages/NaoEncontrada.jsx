import { BotaoLink, Cartao, useTitulo } from '../components/ui.jsx'

export default function NaoEncontrada() {
  useTitulo('Página não encontrada')
  return (
    <Cartao className="max-w-2xl">
      <h1 className="text-3xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-suave">O endereço acessado não existe neste quiz.</p>
      <div className="mt-5">
        <BotaoLink para="/">Voltar ao início</BotaoLink>
      </div>
    </Cartao>
  )
}
