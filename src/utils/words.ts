export type Challenge = {
  id: number
  word: string
  tip: string
}

export const WORDS: Challenge[] = [
  { id: 1, word: "CSS", tip: "Linguagem de estilos" },
  { id: 2, word: "REACT", tip: "Biblioteca para criar interfaces Web" },
  { id: 3, word: "HTML", tip: "Linguagem de marcação" },
  {
    id: 4,
    word: "Javascript",
    tip: "Uma das linguagens de programação mais utilizadas no mundo",
  },
  { id: 5, word: "Typescript", tip: "Para adicionar tipagem no Javascript" },
  { id: 6, word: "PHP", tip: "Linguagem muito popular para o back-end da Web" },
  { id: 7, word: "GIT", tip: "Sistema de controle de versão de código" },
  { id: 8, word: "NODE", tip: "Permite rodar Javascript fora do navegador" },
  {
    id: 9,
    word: "PYTHON",
    tip: "Linguagem famosa por sua simplicidade e uso em IA",
  },
  {
    id: 10,
    word: "SQL",
    tip: "Linguagem padrão para consultar banco de dados",
  },
]
