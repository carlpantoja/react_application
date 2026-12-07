import { Link } from "react-router-dom"
import { cep_url } from "../../components/Url/url"
import Query from "../../components/Form/Query"
import ReadInput from "../../components/Form/ReadInput"
import Connect from "../../components/Connect"
import Load from "../../components/Load"
import styles from "./Cep.module.css"

function CepInfo() {
    const query = Query()
    const {loading, dados, erro} = Connect(`${cep_url}${query}/json/`)

    switch(true) {
        case erro:
            return(
                <div id="container">
                    {loading && <Load />}
                    <p>Algo deu errado!!!</p>
                    <Link to={"/consulta-de-enderecos"}>Voltar</Link>
                </div>
            )
        case dados.length === 0:
            return null
        case dados.erro === "true":
            return(
                <div id="container">
                    {loading && <Load />}
                    <p>Este cep está incorreto ou não existe!</p>
                    <Link to={"/consulta-de-enderecos"}>Voltar</Link>
                </div>
            )
        default:
            return(
                <div id="container">
                    {loading && <Load />}
                    <div id={styles.boxCep}>
                        <h4>Cep: {query}</h4>
                        <ReadInput label={"Endereço"} value={dados.logradouro} />
                        <ReadInput label={"Complemento"} value={dados.complemento} />
                        <ReadInput label={"Bairro"} value={dados.bairro} />
                        <ReadInput label={"Cidade"} value={dados.localidade} />
                        <ReadInput label={"Estado"} value={dados.estado} />
                    </div>

                    <Link to={"/consulta-de-enderecos"}>Voltar</Link>
                </div>
            )
    }
}

export default CepInfo