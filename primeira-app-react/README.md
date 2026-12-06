# Primeira Aplicação React

Atividade de introdução ao React: JSX, componentes funcionais, props e Fragments.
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
│   ├── Header/   → título da página (prop: titulo)
│   ├── Footer/   → texto de rodapé (prop: texto)
│   ├── Card/     → cartão com dados via props (titulo, descricao)
│   └── Lista/    → <ul> gerada com .map() a partir de um array (prop: itens)
├── index.css
└── main.jsx
```

## O que foi aplicado

- **Parte 1:** projeto criado com Vite e boilerplate removido (logos, contador e CSS padrão).
- **Parte 2:** componentes `Header`, `Footer` e `Card`, montados no `App` dentro de um Fragment `<> </>` (elemento raiz único).
- **Parte 3:** componente `Lista` recebe um array de strings via props e renderiza uma `<ul>` com `.map()`, usando `key` única em cada `<li>`.
- **Parte 4:** reflexão abaixo.

## Parte 4 – Reflexão

**Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React).**

Na abordagem **imperativa**, eu descrevo *como* a tela deve ser alterada, passo a passo. Com JavaScript puro, isso significa buscar elementos (`document.querySelector`), criar nós (`createElement`), mudar textos e classes e inserir ou remover elementos na mão. Quando a aplicação cresce, fica difícil acompanhar o que mudou, e é fácil a tela e os dados ficarem fora de sincronia.

Na abordagem **declarativa**, usada pelo React, eu descrevo *como a interface deve ficar* para um determinado estado ou conjunto de dados. Escrevo componentes em JSX que dizem "dado esse array, mostre essa lista", e o React se encarrega de atualizar o DOM quando os dados mudam. O código fica mais curto, mais previsível e mais fácil de reutilizar, porque eu cuido do *o quê* e deixo o *como* para a biblioteca.

**Por que o Virtual DOM otimiza a performance?**

Mexer no DOM real é relativamente caro, porque cada alteração pode obrigar o navegador a recalcular layout e repintar a tela. O Virtual DOM é uma representação leve do DOM, feita com objetos JavaScript, mantida em memória. Quando o estado muda, o React gera uma nova versão do Virtual DOM e a **compara** com a anterior (processo chamado de *diffing* ou reconciliação). Depois, aplica no DOM real **somente as diferenças** encontradas, em vez de refazer a página inteira. Menos operações no DOM real significa menos trabalho para o navegador e uma interface mais rápida. É também por isso que a prop `key` é importante em listas: ela ajuda o React a identificar quais itens mudaram, entraram ou saíram.

## Autor

Joaquim
