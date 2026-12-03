// Configurações gerais do quiz. Edite aqui, sem precisar mexer nas telas.

export const SITE = {
  nome: 'Quiz de Dados e IA',
  subtitulo: 'Estudo e revisão em Dados e Inteligência Computacional',
  curso: 'Sistemas de Informação',
  atividade: 'Atividade Extensionista Curricularizada (AEC)',
  disciplina: 'Tópicos em Sistemas de Informação',
  professora: 'Prof.ª Clarete Aparecida Diniz Gomes',
  grupo: 'Grupo 3',
  integrantes: ['Enzo José Oliveira Pereira', 'Lívya Silva de Carvalho', 'Nathan Massamb Belinato', 'Darleson Vieira Silva Jerônimo', 'Kayan Paiva'],
  ano: 2026,

  // Arquivo do logo do curso, dentro da pasta public/.
  // Enquanto o arquivo não existir, aparece a sigla "SI" no lugar.
  logo: 'logo-si.png',

  // Link do Google Forms de avaliação. Vazio = o botão "Avaliar" não aparece.
  formularioAvaliacao: 'https://docs.google.com/forms/d/e/1FAIpQLSesmd8EFlJjCLE6olI_jRPMY7kuY07sSfVMS8sK1smLfIuTfg/viewform',

  // Link do repositório no GitHub. Vazio = o link não aparece na página Sobre.
  repositorio: 'https://github.com/UEMG-SI-discente/quiz-dados-ia',
}

// Assuntos da área temática do Grupo 3. A chave é o que vai na planilha/JSON.
export const ASSUNTOS = {
  'banco-de-dados': 'Banco de Dados e Modelagem',
  sql: 'SQL',
  'inteligencia-artificial': 'Inteligência Artificial',
  'mineracao-decisao': 'Mineração de Dados e Apoio à Decisão',
}

export const DIFICULDADES = {
  facil: 'Fácil',
  media: 'Média',
  dificil: 'Difícil',
}

// Origem da questão. "enade" ganha o selo em destaque; as demais, etiqueta discreta.
export const ORIGENS = {
  enade: 'Enade',
  poscomp: 'Poscomp',
  concurso: 'Concurso público',
  mestrado: 'Seleção de mestrado',
  grupo: 'Elaborada pelo grupo',
}

// Abaixo deste percentual de acertos, o assunto é indicado para revisão.
export const META_ACERTO = 70
