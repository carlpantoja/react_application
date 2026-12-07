import LocalStorage from "./LocalStorage/LocalStorage"
import styles from "./style/Toggle.module.css"

function Toggle() {
    const [isActive, setIsActive] = LocalStorage("isActive", false)

    const changeToggle = () => {isActive === false ? setIsActive(true) : setIsActive(false)}

    return(<div className={`${styles.toggle} ${isActive ? styles.active : styles.disabled}`} onClick={changeToggle}></div>)
}

export default Toggle