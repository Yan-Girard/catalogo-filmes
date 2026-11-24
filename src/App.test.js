import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('abre o catálogo pela navegação e mostra os filmes', () => {
  render(<App />);

  const navegacao = within(screen.getByRole('navigation', { name: /navegação principal/i }));
  fireEvent.click(navegacao.getByRole('link', { name: 'Catálogo' }));

  expect(screen.getByRole('heading', { name: 'O catálogo' })).toBeInTheDocument();
  expect(screen.getAllByRole('article')).toHaveLength(6);
});

test('abre a página Sobre pela navegação', () => {
  render(<App />);

  const navegacao = within(screen.getByRole('navigation', { name: /navegação principal/i }));
  fireEvent.click(navegacao.getByRole('link', { name: 'Sobre' }));

  expect(screen.getByRole('heading', { name: 'Sobre o Entre Cenas' })).toBeInTheDocument();
});
