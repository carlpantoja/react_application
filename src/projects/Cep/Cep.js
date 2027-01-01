import Search from "../../components/Form/Search"
import styles from "./Cep.module.css"

function Cep() {
    const url = "/consulta-de-enderecos/search"

    function cepFormat(e) {
        const cep = e.target.value.replace(/\D/g, "")
        e.target.value = cep.replace(/^(\d{5})(\d)/, "$1-$2")
    }

    return(
        <div id="container">
            <div id={styles.boxCep}>
                <h1>Pesquise</h1>
                <Search url={url} formId={styles.search} plcHold={"Digite um Cep"} onInpt={cepFormat} />
            </div>
        </div>
    )
}

export default Cep