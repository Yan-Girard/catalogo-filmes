import styles from './Sobre.module.css';

function Sobre() {
  return (
    <section className={styles.pagina}>
      <h1>Sobre o Entre Cenas</h1>
      <p className={styles.abertura}>
        Este é um catálogo simples para encontrar um filme.
      </p>

      <div className={styles.texto}>
        <h2>Como usar</h2>
        <p>
          Na página inicial você encontra alguns filmes. No catálogo, pode ver todos os
          títulos desta seleção e ler as informações de cada um.
        </p>

        <h2>Por trás da página</h2>
        <p>
          Este catálogo foi feito como exercício de React. A navegação entre as páginas
          usa React Router, os cartões recebem os dados por props e cada parte da interface
          tem seu próprio módulo CSS. Os pôsteres são imagens locais do projeto.
        </p>
      </div>

    </section>
  );
}

export default Sobre;
