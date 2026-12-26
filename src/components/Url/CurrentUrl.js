import { useLocation } from "react-router-dom"

const CurrentUrl = () => {
    const currentUrl = useLocation()
    return currentUrl.pathname
}

export default CurrentUrl