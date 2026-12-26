import { Link } from "react-router-dom"
import { tmdb_image } from "./Url/url"

function ArrayObjects({obj, clssName, eventClick, arrayVal}) {
    const values = arrayVal

    return values.map((item, index) => {
        switch(obj) {
            case "link":
                return <Link key={index} to={item.url}>{item.title}</Link>
            case "button":
                return <button className={clssName} key={index} value={item} onClick={eventClick}>{item}</button>
            case "image":
                return <img key={item.id} id={item.id} src={`${tmdb_image}${item.poster_path}`} alt={item.title || item.name} onClick={eventClick} />
            default:
                return null
        }
    })
}

export default ArrayObjects