import { useEffect } from "react"
import LocalStorage from "./LocalStorage/LocalStorage"
import Toggle from "./Toggle"

function Theme() {
    const [theme, setTheme] = LocalStorage("theme", "light_mode")

    const changeTheme = () => {theme === "light_mode" ? setTheme("dark_mode") : setTheme("light_mode")}

    useEffect(() => {document.documentElement.className = theme}, [theme])

    return(
        <div>
            <h6>Alterar Tema</h6>
            <div style={{width: "30px"}} onClick={changeTheme}><Toggle /></div>
        </div>
    )
}

export default Theme