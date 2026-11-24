import { Link } from 'react-router-dom';
import styles from './Rodape.module.css';

function Rodape() {
  return (
    <footer className={styles.rodape}>
      <div className={styles.conteudo}>
        <Link className={styles.marca} to="/">entre cenas</Link>
        <p>Feito para escolher o próximo filme. Sem dar spoiler.</p>
        <span>© 2026</span>
      </div>
    </footer>
  );
}

export default Rodape;
