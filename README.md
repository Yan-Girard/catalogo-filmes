# Entre Cenas

Um catálogo simples de filmes feito em React.

## Executar

No terminal, dentro da pasta `catalogo-filmes`, rode:

```bash
npm start
```

O projeto abre em `http://localhost:3000`.

## Páginas

- **Início:** apresenta o projeto e mostra três filmes.
- **Catálogo:** mostra todos os filmes.
- **Sobre:** explica a ideia do projeto.

## Organização

- `src/App.js` configura as páginas e inclui a navegação e o rodapé.
- `src/components/` guarda o menu, o rodapé e o cartão reutilizável de filme.
- `src/pages/` guarda as três páginas.
- `src/data/filmes.js` guarda os dados e importa os pôsteres locais.
- Os arquivos `.module.css` estilizam cada componente ou página. `src/index.css` contém os estilos globais.

O cartão `FilmeCard` recebe os dados de um filme por props. As páginas Início e Catálogo usam `.map()` para mostrar vários cartões com informações diferentes. A navegação entre páginas usa React Router e não recarrega o site.
