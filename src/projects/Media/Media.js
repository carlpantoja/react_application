import MediaCarousel from "./MediaCarousel"

function Media() {
    return(
        <div id="container">
            <h2>Filmes Populares</h2>
            <MediaCarousel carouselId={"carouselMovie"} type={"movie"} />

            <h2>Séries Populares</h2>
            <MediaCarousel carouselId={"carouselSerie"} type={"tv"} />
        </div>
    )
}

export default Media