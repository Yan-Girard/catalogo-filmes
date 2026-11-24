import { Link } from 'react-router-dom';
import FilmeCard from '../components/FilmeCard';
import filmes from '../data/filmes';
import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.pagina}>
      <section className={styles.apresentacao}>
        <h1>Tem filme que fica com a gente.</h1>
        <p>Uma seleção de histórias para escolher o próximo filme sem pressa.</p>
        <Link to="/catalogo">Ver catálogo</Link>
      </section>

      <section>
        <h2>Alguns filmes</h2>
        <div className={styles.filmes}>
          {filmes.slice(0, 3).map((filme) => (
            <FilmeCard
              key={filme.id}
              filme={filme}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
