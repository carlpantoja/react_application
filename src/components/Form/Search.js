import { useState } from "react"
import { useNavigate } from "react-router-dom"
import styles from "../style/Search.module.css"

function Search({url, formId, plcHold, onInpt}) {
    const [search, setSearch] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if(!search) return

        navigate(`${url}?q=${search}`)
        setSearch("")
    }

    return(
        <form id={styles[formId]} onSubmit={handleSubmit}>
            <input type="search" placeholder={plcHold} onChange={(e) => setSearch(e.target.value)} onInput={onInpt} value={search}/>
            <button><i className="fa fa-search"></i></button>
        </form>
    )
}

export default Search