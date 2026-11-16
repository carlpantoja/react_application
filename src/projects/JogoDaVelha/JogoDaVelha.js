import { useState, useEffect } from "react"
import styles from "./JogoDaVelha.module.css"

function JogoDaVelha() {
    const emptyBlock = Array(9).fill("")
    const [block, setBlock] = useState(emptyBlock)
    const [currentPlayer, setCurrentPlayer] = useState("O")
    const [winner, setWinner] = useState(null)

    const click = (index) => {
        if(winner) return alert("Jogo finalizado!")

        if(block[index] !== "") return alert("Posição ocupada!")

        setBlock(block.map((item, itemIndex) => (itemIndex === index ? currentPlayer: item)))

        setCurrentPlayer(currentPlayer === "X" ? "O" : "X")
    }

    function result() {
        const checkResult = [
            //horizontal
            [block[0], block[1], block[2]],
            [block[3], block[4], block[5]],
            [block[6], block[7], block[8]],
            //vertical
            [block[0], block[3], block[6]],
            [block[1], block[4], block[7]],
            [block[2], block[5], block[8]],
            //diagonal
            [block[0], block[4], block[8]],
            [block[2], block[4], block[6]]
        ]

        checkResult.forEach((block) => {
            if(block.every((item) => item === "O")) return setWinner("O")
            if(block.every((item) => item === "X")) return setWinner("X")
        })

        if(block.every((item) => item !== "")) return setWinner("D")
    }

    const resetGame = () => {
        setCurrentPlayer("O")
        setBlock(emptyBlock)
        setWinner(null)
    }

    useEffect(result, [block])

    return(
        <>
            <main id="container">
                <section id={styles.boxGame}>
                    {block.map((item, index) => {
                        return <button className={`${styles.buttonGame} ${styles[item]}`} key={String(index)} onClick={() => click(index)}>{item}</button>
                    })}
                </section>

                {
                    winner && 
                    <section id={styles.winner}>
                        <span>{winner === "D" ? `Deu empate!` : `${winner} venceu!`}</span>
                        <button id={styles.newGame} onClick={resetGame}>Novo Jogo</button>
                    </section>
                }
            </main>
        </>
    )
}

export default JogoDaVelha