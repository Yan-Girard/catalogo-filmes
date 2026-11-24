import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <header className={styles.cabecalho}>
      <Link className={styles.marca} to="/">Entre Cenas</Link>
      <nav className={styles.menu} aria-label="Navegação principal">
        <Link to="/">Início</Link>
        <Link to="/catalogo">Catálogo</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>
    </header>
  );
}

export default Navbar;
