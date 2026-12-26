import CurrentUrl from "../Url/CurrentUrl"
import Search from "./Search"

function NavSearch() {
    const url = CurrentUrl()

    switch(true) {
        case url.includes("/filmes-series"):
            if(url.includes("/filmes-series/search")) return <Search url={url} formId={"search"} plcHold={"Pesquise filmes e séries"} />
            else return <Search url={`${url}/search`} formId={"search"} plcHold={"Pesquise filmes e séries"} />
        default:
            return null
    }

}

export default NavSearch