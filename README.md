# Quiz de Dados e IA

Quiz interativo para estudo e revisão em **Dados e Inteligência Computacional**: banco de dados, modelagem, SQL, inteligência artificial, mineração de dados e apoio à decisão.

O Enade é a fonte principal das questões. O quiz também usa questões do Poscomp, de concursos públicos, de seleções de mestrado e questões elaboradas pelo grupo. Toda questão do Enade aparece com um selo em destaque (por exemplo, *Enade 2021 · Questão 23*).

Projeto desenvolvido como Atividade Extensionista Curricularizada (AEC) da disciplina Tópicos em Sistemas de Informação, curso de Sistemas de Informação, pelo **Grupo 3**: Enzo José Oliveira Pereira, Lívya Silva de Carvalho, Nathan Massamb Belinato, Darleson Vieira Silva Jerônimo e Kayan Paiva.

**Acesse:** https://uemg-si-discente.github.io/quiz-dados-ia/

## Funcionalidades

- Filtro por assunto, dificuldade e origem (só Enade ou todas as fontes)
- Feedback em cada questão: alternativa correta, explicação e fonte
- Resultado por assunto, com indicação do que revisar
- Histórico de desempenho salvo apenas no navegador do aluno
- Página de fontes com prova, instituição, ano e número de cada questão
- Acessibilidade: navegação por teclado, leitor de tela, ajuste de fonte, alto contraste e VLibras

## Tecnologias

React, Vite, Tailwind CSS e GitHub Pages. Não há servidor, banco de dados nem login: **o custo de manutenção é zero**.

## Como rodar no seu computador

Requisito: [Node.js](https://nodejs.org) 20 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Como adicionar questões

As questões ficam em `src/data/questoes.json`. O jeito mais fácil de editar é pela planilha `dados/questoes.csv`, que já traz todas as questões do quiz:

1. No Google Sheets, abra **Arquivo > Importar > Fazer upload** e envie `dados/questoes.csv`.
2. Acrescente as questões novas em **linhas novas**, sem apagar as que já existem.
3. Baixe em **Arquivo > Fazer download > Valores separados por vírgula (.csv)** e salve por cima de `dados/questoes.csv`.
4. Rode `npm run importar` e depois `npm run validar`, e corrija o que for apontado.

> **Atenção:** o `npm run importar` substitui todas as questões do site pelas da planilha. Uma questão que não estiver na planilha some do quiz.
> Se alguém editou `src/data/questoes.json` direto, rode `npm run exportar` antes, para a planilha ficar igual ao site.

### Campos de cada questão

| Campo | O que é | Exemplo |
|---|---|---|
| `id` | Código único | `enade-2021-23` |
| `origem` | `enade`, `poscomp`, `concurso`, `mestrado` ou `grupo` | `enade` |
| `prova` | Nome da prova ou processo seletivo | `Enade Computação` |
| `instituicao` | Responsável pela prova | `Inep` |
| `ano` | Ano da prova | `2021` |
| `numero` | Número da questão (obrigatório para Enade e Poscomp) | `23` |
| `assunto` | `banco-de-dados`, `sql`, `inteligencia-artificial` ou `mineracao-decisao` | `sql` |
| `dificuldade` | `facil`, `media` ou `dificil` | `media` |
| `enunciado` | Texto da questão. Veja a formatação aceita logo abaixo | |
| `alternativas` | De 2 a 5 alternativas | |
| `gabarito` | Letra correta | `C` |
| `explicacao` | Por que a resposta certa está certa e as outras não | |
| `referencia` | Link para a prova original (opcional) | |
| `imagem` | Figura da prova (opcional): `{ "arquivo": "questoes/nome.png", "descricao": "..." }`. O arquivo fica em `public/questoes/`, e a descrição é lida por leitores de tela. Na planilha, use as colunas `imagem` e `imagem_descricao` | |

### Formatação dos textos

Vale para `enunciado`, `alternativas` e `explicacao`:

- Linha em branco: novo parágrafo.
- `` `crases` ``: código no meio do texto.
- Três crases (```` ``` ````) numa linha, o código nas linhas seguintes e três crases de novo para fechar: bloco de código (SQL, Prolog etc.), mantendo os espaços.
- `[figura]` sozinho numa linha do enunciado: lugar onde a imagem da questão aparece (sem ele, ela vai para o fim do enunciado).
- Linhas começando com `|`: tabela (`| coluna | coluna |`), e a primeira linha é o cabeçalho. Uma linha `Tabela NOME` logo antes vira o título da tabela.

### Provas usadas

Os PDFs das provas e gabaritos usados estão em `docs/provas/`. As questões atuais vêm do Enade 2021 de Sistemas de Informação (gabarito definitivo do Inep) e do Poscomp 2025 (gabarito definitivo do Edital SBC nº 10/2025).
| `provisoria` | `true` em questões de exemplo. Bloqueia a publicação | |

## Fluxo de trabalho no GitHub

- **`developer`**: branch de trabalho. Todo mundo desenvolve aqui.
- **`main`**: versão publicada. Só recebe código por **pull request** da `developer`, aprovado pelos integrantes do grupo.

A cada pull request, o GitHub Actions confere as questões e testa se o site compila. Quando o PR é aceito na `main`, o site é publicado automaticamente no GitHub Pages.

A publicação é **bloqueada** se houver questão provisória, sem gabarito, sem explicação ou sem fonte.

## Configurações

Nome do curso, integrantes, link do formulário de avaliação, link do repositório e logo ficam em `src/config.js`. O logo do curso deve ser salvo em `public/logo-si.png`.

## Licença

MIT. Pode ser usado, modificado e continuado pelas próximas turmas.
