import { useState, useEffect } from "react"
import Toggle from "./Toggle"

function Theme() {
    const [theme, setTheme] = useState(() => {
        try{
            const saved = localStorage.getItem("theme")
            return saved ? JSON.parse(saved) : "light_mode"
        } catch(err) {
            console.error("Erro! ", err)
            return false
        }
    })

    const changeTheme = () => {theme === "light_mode" ? setTheme("dark_mode") : setTheme("light_mode")}

    useEffect(() => {
        document.documentElement.className = theme
        localStorage.setItem("theme", JSON.stringify(theme))
    }, [theme])

    return(
        <div>
            <h6>Alterar Tema</h6>
            <div style={{width: "30px"}} onClick={changeTheme}><Toggle /></div>
        </div>
    )
}

export default Theme