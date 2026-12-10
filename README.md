# Entregável 1 - Fundamentos de React e Componentes

Primeira aplicação React, criada com **Vite** (template React). É a vitrine de uma loja de carros seminovos, montada com componentes funcionais.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── components/
│   ├── Header.jsx   # título e subtítulo da página (props)
│   ├── Footer.jsx   # rodapé com o ano atual
│   ├── Card.jsx     # card de carro: imagem, título, descrição e preço (props)
│   └── Lista.jsx    # recebe um array de strings e renderiza uma <ul> com .map()
├── App.jsx          # monta tudo dentro de um Fragment <> </>
├── main.jsx
└── index.css
```

## O que foi feito

- **Parte 1:** projeto criado com Vite, boilerplate removido (logos, `App.css` e contador) e pasta `src/components` criada.
- **Parte 2:** componentes `Header`, `Footer` e `Card`. O `Card` recebe os dados por props. O `App` renderiza tudo dentro de um único elemento raiz, um Fragment (`<> </>`).
- **Parte 3:** componente `Lista`, que recebe `itens` (array de strings) e usa `.map()` com uma `key` única em cada `<li>`.

## Reflexão: imperativo × declarativo e Virtual DOM

**Abordagem imperativa (JavaScript puro):** a gente diz **como** fazer, passo a passo. Seleciona o elemento (`document.querySelector`), cria nós (`createElement`), altera o texto, adiciona classes, insere e remove do DOM. Também precisa lembrar de atualizar manualmente cada parte da tela sempre que um dado muda. Em telas grandes, isso gera muito código e bugs de interface que fica desatualizada.

**Abordagem declarativa (React):** a gente descreve **o que** a tela deve mostrar para um certo estado, com JSX (`<Card titulo={carro.titulo} />`), e o React se encarrega de chegar lá. Quando o dado muda, o componente é renderizado de novo e o React descobre sozinho o que precisa mudar no DOM real.

**Por que o Virtual DOM otimiza a performance?** Mexer no DOM real é caro, porque cada alteração pode fazer o navegador recalcular layout e repintar a tela. O Virtual DOM é uma cópia leve da interface em objetos JavaScript. Quando o estado muda, o React gera uma nova árvore virtual e compara com a anterior (*diffing*/*reconciliação*). Depois aplica no DOM real **só as diferenças**, agrupadas em lote. Assim são feitas menos operações no DOM, e as que são feitas são mais baratas. As `key`s nas listas ajudam o React a identificar qual item mudou sem refazer a lista inteira.
