import { HashRouter, Route, Routes } from 'react-router-dom'
import { AcessibilidadeProvider } from './lib/acessibilidade.jsx'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Estudar from './pages/Estudar.jsx'
import Quiz from './pages/Quiz.jsx'
import Resultado from './pages/Resultado.jsx'
import Desempenho from './pages/Desempenho.jsx'
import Fontes from './pages/Fontes.jsx'
import Sobre from './pages/Sobre.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

// HashRouter (endereços com #) funciona no GitHub Pages sem configuração extra.
export default function App() {
  return (
    <AcessibilidadeProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="estudar" element={<Estudar />} />
            <Route path="quiz" element={<Quiz />} />
            <Route path="resultado" element={<Resultado />} />
            <Route path="desempenho" element={<Desempenho />} />
            <Route path="fontes" element={<Fontes />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </HashRouter>
    </AcessibilidadeProvider>
  )
}
