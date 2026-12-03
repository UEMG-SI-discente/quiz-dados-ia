import { useState } from 'react'
import { SITE } from '../config.js'

// Mostra o logo do curso de SI (public/logo-si.png). Se o arquivo não existir,
// mostra a sigla "SI" no mesmo espaço.
export default function Logo() {
  const [falhou, setFalhou] = useState(false)
  const caminho = `${import.meta.env.BASE_URL}${SITE.logo}`

  if (!SITE.logo || falhou) {
    return (
      <div
        aria-hidden="true"
        className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-md bg-tinta text-white grid place-items-center font-display font-bold text-xl sm:text-2xl"
      >
        SI
      </div>
    )
  }

  return (
    <img
      src={caminho}
      alt={`Logo do curso de ${SITE.curso}`}
      onError={() => setFalhou(true)}
      className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-md"
    />
  )
}
