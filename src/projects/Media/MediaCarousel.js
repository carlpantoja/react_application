import { tmdb_url } from "../../components/Url/url"
import CardImage from "./CardImage"
import styles from "../../components/style/Carousel.module.css"

function MediaCarousel({carouselId, type}) {
    const API = process.env.REACT_APP_TMDb_API_KEY
    const url = `${tmdb_url}/${type}/popular?${API}`

    const boxId = `box${type.charAt(0).toUpperCase() + type.slice(1)}`
    
    return(
        <div id={styles[carouselId]}>
            <CardImage url={url} type={type} id={boxId} />
        </div>
    )
}

export default MediaCarousel