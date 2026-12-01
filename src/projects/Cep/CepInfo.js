import { Link } from "react-router-dom"
import { cep_url } from "../../components/url"
import Connect from "../../components/Connect"
import Query from "../../components/Query"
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

                        <label>Endereço: 
                            <input type="text" name="logradouro" value={dados.logradouro} readOnly />
                        </label>

                        <label>Complemento: 
                            <input type="text" name="complemento" value={dados.complemento} readOnly />
                        </label>

                        <label>Bairro: 
                            <input type="text" name="bairro" value={dados.bairro} readOnly />
                        </label>

                        <label>Cidade: 
                            <input type="text" name="localidade" value={dados.localidade} readOnly />
                        </label>

                        <label>Estado: 
                            <input type="text" name="estado" value={dados.estado} readOnly />
                        </label>
                    </div>

                    <Link to={"/consulta-de-enderecos"}>Voltar</Link>
                </div>
            )
    }
}

export default CepInfo