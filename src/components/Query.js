import { useSearchParams } from "react-router-dom"

function Query() {
    const [searchParams] = useSearchParams()
    const query = searchParams.get("q")

    return query
}

export default Query