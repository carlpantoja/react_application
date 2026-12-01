import { useState, useEffect, useCallback } from "react"

function Connect(url) {
    const [dados, setDados] = useState([])
    const [loading, setLoading] = useState(false)
    const [erro, setErro] = useState()

    const handleData = useCallback(async () => {
        setLoading(true)
        setErro(false)

        try {
            const response = await fetch(url)
            const data = await response.json()

            setDados(data)
        } catch {
            setErro(true)
        } finally {
            setLoading(false)
        }
    }, [url])

    useEffect(() => {handleData()}, [handleData])

    return{loading, dados, erro}
}

export default Connect