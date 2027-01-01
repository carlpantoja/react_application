import { useState, useRef } from "react"
import ArrayObjects from "../../components/ArrayObjects"
import Connect from "../../components/Connect"
import Load from "../../components/Load"
import Dialog from "../../components/Dialog"
import Content from "./Content"
import styles from "./Media.module.css"

function CardImage({url, type, id}) {
    const {loading, dados, erro} = Connect(url)
    const [content, setContent] = useState([])
    const dialogRef = useRef(null)

    const openDialog = () => {
        if(dialogRef.current) dialogRef.current.showModal()
    }

    const handleId = (e) => {
        return setContent(<Content id={e.target.id} type={type} />)
    }

    switch(true) {
        case erro:
            return(
                <div id="container">
                    {loading && <Load />}
                    <p>Algo deu errado!!!</p>
                </div>
            )
        case dados.results === undefined:
            return loading && <Load />
        default:
            return(
                <>
                    <div id={styles[id]}>
                        {loading && <Load />}
                        <ArrayObjects obj={"image"} eventClick={(e) => {handleId(e); openDialog()}} arrayVal={dados.results} />
                    </div>

                    <Dialog ref={dialogRef} obj={content} />
                </>
            )
    }
}

export default CardImage