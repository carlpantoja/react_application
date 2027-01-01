import styles from "./Calculadora.module.css"

function Display({value}) {
    return(
        <div id={styles.boxDisplay}>
            <textarea id={styles.display} value={value} readOnly></textarea>
        </div>
    )
}

export default Display