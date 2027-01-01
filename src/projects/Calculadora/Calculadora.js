import { useState } from "react"
import ArrayObjects from "../../components/ArrayObjects"
import Display from "./Display"
import styles from "./Calculadora.module.css"

function Calculadora() {
    const numbers = [9, 8, 7, 6, 5, 4, 3, 2, 1, ".", 0]
    const operators = ["/", "X", "-", "+"]

    const [num, setNum] = useState(0)
    const [num1, setNum1] = useState(0)
    const [operator, setOperator] = useState()

    function handleNum(e) {
        if(num === 0) return setNum(e.target.value)
        else return setNum(num + e.target.value)
    }

    function handleOperation(e) {
        setOperator(e.target.value)
        setNum1(num)
        setNum(0)
    }

    function clear() {
        setNum(0)
        setNum1(0)
        setOperator("")
    }

    function exp() {
        setNum(Math.pow(num,2))
    }

    function percentage() {
        setNum(num/100)
    }

    function sign() {
        setNum(num*(-1))
    }

    function calculate() {
        switch(operator) {
            case "/":
                setNum(num1/num)
                break
            case "X":
                setNum(num1*num)
                break
            case "-":
                setNum(num1-num)
                break
            case "+":
                setNum(parseFloat(num1)+parseFloat(num))
                break
            default:
                setNum(0)
                break
        }
    }

    return(
        <main id="container">
            <div id={styles.boxCalc}>
                <Display value={num}/>

                <section id={styles.buttons}>
                    <section id={styles.leftButton}>
                        <div id={styles.funcButton}>
                            <button className={styles.func} onClick={clear}>AC</button>
                            <button className={styles.func} onClick={exp}>&#8339;&#178;</button>
                            <button className={styles.func} onClick={percentage}>%</button>
                        </div>

                        <div id={styles.numbers}>
                            <ArrayObjects obj={"button"} clssName={styles.number} eventClick={handleNum} arrayVal={numbers} />
                            <button className={styles.number} onClick={sign}>&#177;</button>
                        </div>
                    </section>

                    <section id={styles.rightButton}>
                        <div id={styles.operators}>
                            <ArrayObjects obj={"button"} clssName={styles.operator} eventClick={handleOperation} arrayVal={operators} />
                        </div>
                        <button className={styles.operator} onClick={calculate}>=</button>
                    </section>
                </section>
            </div>
        </main>
    )
}

export default Calculadora