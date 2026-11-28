import { useAxiosWithToken } from "@/hooks"
import { useEffect, useState } from "react"

const useSalarySlip = () => {
    const [idCard, setIdCard] = useState<any>()
    const [loading, setLoading] = useState(false)
    const getIdCard = () => {
        setLoading(true)
        useAxiosWithToken.post("/sabka/generate/pdf/preview/salary-slip?month=SHAHRIVAR&year=1405").then((res) => {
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
export default useSalarySlip