import { useAxiosWithToken } from "@/hooks"
import { useEffect, useState } from "react"

const useIdCard = () => {
    const [idCard, setIdCard] = useState<any>()
    const [loading, setLoading] = useState(false)
    const getIdCard = () => {
        setLoading(true)
        useAxiosWithToken.post("/sabka/personnel/card/get").then((res) => {
            if (res.data) {
                setIdCard(res.data?.personnelCardUrl)
            }
        }).finally(() => setLoading(false))
    }
    useEffect(() => {
        getIdCard()
    }, [])
    return {
        idCard,
        loading
    }
}
export default useIdCard