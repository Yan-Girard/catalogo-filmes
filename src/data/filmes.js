import posterAmelie from '../assets/posters/amelie.jpg';
import posterCentral from '../assets/posters/central.jpg';
import posterCastelo from '../assets/posters/castelo.jpg';
import posterAmanhecer from '../assets/posters/antes.jpg';
import posterBacurau from '../assets/posters/bacurau.jpg';
import posterBudapeste from '../assets/posters/grande.jpg';

const filmes = [
  {
    id: 'amelie',
    titulo: 'O Fabuloso Destino de Amélie Poulain',
    ano: 2001,
    categoria: 'Romance',
    duracao: '2h 02min',
    diretor: 'Jean-Pierre Jeunet',
    resumo:
      'Em Montmartre, Amélie começa a mudar a vida das pessoas ao redor com pequenos gestos — e acaba olhando com mais carinho para a própria vida.',
    poster: posterAmelie,
  },
  {
    id: 'central',
    titulo: 'Central do Brasil',
    ano: 1998,
    categoria: 'Drama',
    duracao: '1h 53min',
    diretor: 'Walter Salles',
    resumo:
      'Uma professora aposentada e um menino atravessam o país em busca da família dele. No caminho, os dois também aprendem a confiar um no outro.',
    poster: posterCentral,
  },
  {
    id: 'castelo',
    titulo: 'O Castelo Animado',
    ano: 2004,
    categoria: 'Animação',
    duracao: '1h 59min',
    diretor: 'Hayao Miyazaki',
    resumo:
      'Depois de um feitiço inesperado, Sophie encontra abrigo em um castelo que anda por aí e é tão estranho quanto seu dono, o mago Howl.',
    poster: posterCastelo,
  },
  {
    id: 'amanhecer',
    titulo: 'Antes do Amanhecer',
    ano: 1995,
    categoria: 'Romance',
    duracao: '1h 41min',
    diretor: 'Richard Linklater',
    resumo:
      'Dois jovens se conhecem num trem e resolvem passar a noite caminhando por Viena, conversando sobre tudo e sobre nada.',
    poster: posterAmanhecer,
  },
  {
    id: 'bacurau',
    titulo: 'Bacurau',
    ano: 2019,
    categoria: 'Suspense',
    duracao: '2h 11min',
    diretor: 'Kleber Mendonça Filho e Juliano Dornelles',
    resumo:
      'Os moradores de um pequeno povoado do sertão percebem que a cidade sumiu dos mapas e precisam se unir para entender o que está acontecendo.',
    poster: posterBacurau,
  },
  {
    id: 'budapeste',
    titulo: 'O Grande Hotel Budapeste',
    ano: 2014,
    categoria: 'Comédia',
    duracao: '1h 39min',
    diretor: 'Wes Anderson',
    resumo:
      'As lembranças de um antigo mensageiro revelam uma aventura cheia de confusões, amizade e hóspedes excêntricos em um hotel europeu.',
    poster: posterBudapeste,
  },
];

export default filmes;
