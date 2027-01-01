import { useState, useEffect, useCallback } from "react"
import { tmdb_url, tmdb_image } from "../../components/Url/url"
import Connect from "../../components/Connect"
import Load from "../../components/Load"
import MediaContent from "./MediaContent"

function Content({id, type}) {
    const API = process.env.REACT_APP_TMDb_API_KEY
    const url = `${tmdb_url}/${type}/${id}?${API}`
    const {loading, dados, erro} = Connect(url)

    const [content, setContent] = useState([])

    const handleContent = useCallback(async() => {
        switch(true) {
            case dados.length === 0:
            case dados.genres.length === 0:
            case dados.production_companies === 0:
                return <Load />
            default:
                const genres = dados.genres.map((genre, index) => {
                    if(index === dados.genres.length - 1) return genre.name.concat(".")
                    else return genre.name.concat(", ")
                })

                const production = dados.production_companies.map((production, index) => {
                    if(index === dados.production_companies.length - 1) return production.name.concat(".")
                    else return production.name.concat(", ")
                })

                const arr_content = {
                    language: dados.original_language,
                    title: dados.title || dados.name,
                    original_title: dados.original_title || dados.original_name,
                    overview: dados.overview,
                    genre: genres,
                    image: `${tmdb_image}${dados.poster_path}`,
                    backdrop: `${tmdb_image}${dados.backdrop_path}`,
                    season: dados.number_of_seasons,
                    episodes: dados.number_of_episodes,
                    release: dados.release_date || dados.first_air_date,
                    runtime: dados.runtime || dados.episode_run_time,
                    production: production,
                    homepage: dados.homepage
                }

                return setContent(arr_content)
        }
    }, [dados])

    useEffect(() => {handleContent()}, [handleContent])

    switch(true) {
        case erro:
            return(
                <div id="container">
                    {loading && <Load />}
                    <p>Algo deu errado!!!</p>
                </div>
            )
        case content.length === 0:
            return <Load />
        default:
            return <MediaContent content={content} loading={loading}/>
    }
}

export default Content