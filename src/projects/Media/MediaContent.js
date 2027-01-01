import { Link } from "react-router-dom"
import Load from "../../components/Load"
import styles from "./Media.module.css"

function MediaContent({content, loading}) {
    return(
        <section className={styles.content}>
            {loading && <Load />}
            <div className={styles.backImage} style={{backgroundImage: `url(${content.backdrop})`}}></div>
            <div className={styles.top}>
                <img src={content.image} alt={content.title} />
                <div>
                    <h1>{content.title}</h1>
                    <h2>{content.genre}</h2>
                    <h3>Sinopse: {content.overview}</h3>
                    <br />
                    {content.season !== undefined ? <h3>Temporadas: {content.season}</h3> : null}
                    {content.episodes !== undefined ? <h3>Episódios: {content.episodes}</h3> : null}
                    {content.production.length !== 0 ? <h3>Produção: {content.production}</h3> : null}
                    {content.release.length !== 0 ? <h3>Data de lançamento: {content.release}</h3> : null}
                    {content.runtime.length !== 0 ? <h3>Duração: {content.runtime} min</h3> : null}
                    {content.homepage ? <h3>Site oficial: <Link to={content.homepage}>{content.homepage}</Link></h3> : null}
                </div>
            </div>
        </section>
    )
}

export default MediaContent