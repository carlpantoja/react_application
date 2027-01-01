import styles from "./JogoDaVelha.module.css"

function NewGame({winner, eventClick}) {
    return(
        <section id={styles.winner}>
            <span>{winner === "D" ? `Deu empate!` : `${winner} venceu!`}</span>
            <button id={styles.newGame} onClick={eventClick}>Novo Jogo</button>
        </section>
    )
}

export default NewGame