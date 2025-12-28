import { useEffect, useState } from "react";

export default function useFetch(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    async function fetchData() {
        try {
        setLoading(true)
        const resp = await fetch(url)
        if(!resp.ok) throw new Error(resp.statusText)
        
        const result = await resp.json()
        setData(result)
        setError(null)
        setLoading(false)
        } catch(e) {
        setError(`${e}. some error occured`)
        setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [url])

    return {data, error, loading}
}