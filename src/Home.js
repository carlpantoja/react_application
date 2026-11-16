import { array_url } from "./components/url"
import { Link } from "react-router-dom"

function Home() {
    return(
        <main id="container">
            {array_url.map(item => {return <Link key={item.id} to={item.url}>{item.title}</Link>})}
        </main>
    )
}

export default Home