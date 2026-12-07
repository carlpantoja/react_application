import { useState, useEffect } from "react"

const LocalStorage = (key, initialValue) => {
    const [value, setValue] = useState(() => {
        const saved = localStorage.getItem(key)
        return saved ? JSON.parse(saved) : initialValue
    })

    useEffect(() => {localStorage.setItem(key, JSON.stringify(value))}, [key, value])

    return [value, setValue]
}

export default LocalStorage