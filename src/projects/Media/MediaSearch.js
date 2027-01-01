import { tmdb_url } from "../../components/Url/url"
import Query from "../../components/Form/Query"
import CardImage from "./CardImage"

function MediaSearch() {
    const API = process.env.REACT_APP_TMDb_API_KEY
    const query = Query()
    const url_movie = `${tmdb_url}/search/movie?${API}&query=${query}`
    const url_serie = `${tmdb_url}/search/tv?${API}&query=${query}`
    
    return(
        <div id="container">
            <h2>{query}</h2>

            <section>
                <CardImage url={url_movie} type={"movie"} id={"searchMovie"} />
                <CardImage url={url_serie} type={"tv"} id={"searchSerie"} />
            </section>
        </div>
    )
}

export default MediaSearch