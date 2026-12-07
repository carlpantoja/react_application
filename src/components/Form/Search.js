import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Search({url, formId, plcHold, onInpt}) {
    const [search, setSearch] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if(!search) return

        navigate(`${url}/search?q=${search}`)
        setSearch("")
    }

    return(
        <form id={formId} onSubmit={handleSubmit}>
            <input type="search" placeholder={plcHold} onChange={(e) => setSearch(e.target.value)} onInput={onInpt} value={search}/>
            <button><i className="fa fa-search"></i></button>
        </form>
    )
}

export default Search