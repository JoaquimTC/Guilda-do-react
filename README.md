# Guilda do React

Primeira aplicação React da faculdade, com tema de RPG: cada conceito vira uma carta com raridade.
Projeto criado com **Vite** (template React).

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço que aparece no terminal (normalmente `http://localhost:5173`).

## Estrutura

```
src/
├── App/
│   ├── App.jsx
│   └── App.css
├── components/
│   ├── Header/   → título e subtítulo (props: titulo, subtitulo)
│   ├── Footer/   → texto de rodapé (prop: texto)
│   ├── Card/     → carta com dados via props (icone, titulo, descricao, nivel)
│   └── Lista/    → <ul> gerada com .map() a partir de um array (prop: itens)
├── index.css
└── main.jsx
```

## O que foi
