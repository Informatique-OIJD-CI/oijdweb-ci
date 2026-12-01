import styles from './PageHeader.module.css'

// Titre + phrase d'introduction en haut de chaque page.
export default function PageHeader({ titre, intro }) {
  return (
    <section className={styles.bandeau}>
      <div className={`conteneur ${styles.contenu}`}>
        <h1>{titre}</h1>
        {intro ? <p>{intro}</p> : null}
      </div>
    </section>
  )
}