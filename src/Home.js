import { array_url } from "./components/Url/url"
import ArrayObjects from "./components/ArrayObjects"

function Home() {
    return(
        <main id="container">
            <ArrayObjects obj={"link"} arrayVal={array_url} />
        </main>
    )
}

export default Home