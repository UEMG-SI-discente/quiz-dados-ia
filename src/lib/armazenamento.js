// Leitura e escrita segura no navegador. Se o armazenamento estiver bloqueado
// (modo anônimo, privacidade alta), o quiz continua funcionando sem salvar.

function ler(storage, chave, padrao) {
  try {
    const valor = storage.getItem(chave)
    return valor ? JSON.parse(valor) : padrao
  } catch {
    return padrao
  }
}

function gravar(storage, chave, valor) {
  try {
    storage.setItem(chave, JSON.stringify(valor))
    return true
  } catch {
    return false
  }
}

function remover(storage, chave) {
  try {
    storage.removeItem(chave)
  } catch {
    /* sem armazenamento disponível */
  }
}

const local = () => (typeof window !== 'undefined' ? window.localStorage : null)
const sessao = () => (typeof window !== 'undefined' ? window.sessionStorage : null)

export const armazenamentoLocal = {
  ler: (chave, padrao) => (local() ? ler(local(), chave, padrao) : padrao),
  gravar: (chave, valor) => (local() ? gravar(local(), chave, valor) : false),
  remover: (chave) => local() && remover(local(), chave),
}

export const armazenamentoSessao = {
  ler: (chave, padrao) => (sessao() ? ler(sessao(), chave, padrao) : padrao),
  gravar: (chave, valor) => (sessao() ? gravar(sessao(), chave, valor) : false),
  remover: (chave) => sessao() && remover(sessao(), chave),
}
