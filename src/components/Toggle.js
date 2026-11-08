import { useState, useEffect } from "react"
import styles from "./style/Toggle.module.css"

function Toggle() {
    const [isActive, setIsActive] = useState(() => {
        try {
            const saved = localStorage.getItem("isActive")
            return saved ? JSON.parse(saved) : false
        } catch(err) {
            console.error("Erro! ", err)
            return false
        }
    })

    const changeToggle = () => {isActive === false ? setIsActive(true) : setIsActive(false)}

    useEffect(() => {localStorage.setItem("isActive", JSON.stringify(isActive))}, [isActive])

    return(<div className={`${styles.toggle} ${isActive ? styles.active : styles.disabled}`} onClick={changeToggle}></div>)
}

export default Toggle