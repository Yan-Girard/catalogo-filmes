import { Link } from 'react-router-dom';
import styles from './Rodape.module.css';

function Rodape() {
  return (
    <footer className={styles.rodape}>
      <div className={styles.conteudo}>
        <Link className={styles.marca} to="/">Entre cenas</Link>
        <p>Escolha seu próximo filme.</p>
        <span>2026</span>
      </div>
    </footer>
  );
}

export default Rodape;
