import FilmeCard from '../components/FilmeCard';
import filmes from '../data/filmes';
import styles from './Catalogo.module.css';

function Catalogo() {
  return (
    <section className={styles.pagina}>
      <header className={styles.cabecalho}>
        <h1>Catálogo</h1>
        <p>Conheça os filmes.</p>
      </header>

      <div className={styles.grade}>
        {filmes.map((filme) => (
          <FilmeCard key={filme.id} filme={filme} />
        ))}
      </div>
    </section>
  );
}

export default Catalogo;
