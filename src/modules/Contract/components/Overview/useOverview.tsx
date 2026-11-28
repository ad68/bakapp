import { toastError } from "@/components/kit/toast"
import { useAxiosWithToken } from "@/hooks"
import { useNegotiationStore } from "@/store/negotiationStore"
import { useEffect, useState } from "react"

const useOverview = () => {
    const { employee } = useNegotiationStore()
    const [contractLoading, setContractLoading] = useState(false)
    const [contract, setContract] = useState()
    const [settlement, setSettlement] = useState()

    const getPdf = () => {
        setContractLoading(true)
        useAxiosWithToken.post("/sabka/generate/pdf/v2/preview/contract").then(res => {
            if (res.data.visit === true) {
                setContract(res.data.contract)
                if (res.data.settlement) {
                    setSettlement(res.data.settlement)
                }
            }
            else {
                toastError("خطا در دریافت قرارداد")
            }
        }).finally(() => setContractLoading(false))
    }
    useEffect(() => {
        getPdf()
    }, [])
    return {
        employee,
        contract,
        settlement,
        contractLoading
    }
}
export default useOverview