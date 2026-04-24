# 🧠 Adivinhe

👉 **[JOGUE AGORA CLICANDO AQUI](https://ThiagoMarcelinoVieira.github.io/adivinhe/)** 👈

Um jogo de adivinhação de palavras com a temática de tecnologia e programação, inspirado na clássica Forca e no Termo. O jogador recebe uma dica e precisa descobrir a palavra oculta antes que suas tentativas acabem.

## 🎮 Funcionalidades

* **Dicas Dinâmicas:** Cada palavra possui uma dica relacionada ao mundo do desenvolvimento (ex: Git, React, CSS).
* **Controle de Tentativas:** O jogador possui um limite máximo de palpites (8 tentativas).
* **Histórico de Letras:** Exibição visual das letras que já foram utilizadas e se estão corretas ou incorretas.
* **Interface Responsiva:** Layout limpo e moderno para facilitar a jogabilidade.

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando as seguintes tecnologias de ponta:

* **[React 19](https://react.dev/)** - Biblioteca principal para construção da interface.
* **[TypeScript](https://www.typescriptlang.org/)** - Adicionando tipagem estática e segurança ao código.
* **[Vite 8](https://vitejs.dev/)** - Ferramenta de build e servidor de desenvolvimento super rápido.
* **[GitHub Pages](https://pages.github.com/)** - Para o deploy (hospedagem) da aplicação.

## 🚀 Como rodar o projeto localmente

Siga os passos abaixo para executar o jogo na sua própria máquina:

**1. Clone o repositório:**
```bash
git clone [https://github.com/ThiagoMarcelinoVieira/adivinhe.git](https://github.com/ThiagoMarcelinoVieira/adivinhe.git)
```

**2. Acesse a pasta do projeto:**
```bash
cd adivinhe
```

**3. Instale as dependências:**
```bash
npm install
```

**4. Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

O jogo estará disponível no seu navegador, geralmente no endereço `http://localhost:5173`.

## 📜 Scripts Disponíveis

No diretório do projeto, você pode rodar os comandos configurados no `package.json`:

* `npm run dev`: Roda o aplicativo em modo de desenvolvimento.
* `npm run build`: Compila o TypeScript e gera a versão otimizada de produção na pasta `dist`.
* `npm run preview`: Inicia um servidor local para visualizar a versão final de produção gerada pelo `build`.