import styles from './FilmeCard.module.css';

function FilmeCard({ filme }) {
  return (
    <article className={styles.card}>
      <div className={styles.imagem}>
        <img src={filme.poster} alt={`Pôster ilustrado de ${filme.titulo}`} />
        <span className={styles.categoria}>{filme.categoria}</span>
      </div>
      <div className={styles.info}>
        <h3 className={styles.titulo}>{filme.titulo}</h3>
        <p className={styles.detalhes}>{filme.ano} <span>·</span> {filme.duracao}</p>
        <p className={styles.resumo}>{filme.resumo}</p>
        <p className={styles.diretor}>Direção: {filme.diretor}</p>
      </div>
    </article>
  );
}

export default FilmeCard;
