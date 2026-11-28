import { toastError } from "@/components/kit/toast"
import { useAxios } from "@/hooks"
import { shamsiToMiladi } from "@/utils/global"
import { useState } from "react"

const useTools = () => {
    const [fromDate, setFromDate] = useState<any>()
    const [toDate, setToDate] = useState<any>()
    const [meter, setMeter] = useState<any>()
    const [hectar, setHectar] = useState<any>()
    const [dateDiffResult, setResult] = useState()
    const [hectarResult, setHectarResult] = useState()
    const [meterResult, setMeterResult] = useState()
    const [hectarLoading, setHectarLoading] = useState<boolean>(false)
    const [meterLoading, setMeterLoading] = useState<boolean>(false)
    const [dateDiffLoading, setDateDiffLoading] = useState<boolean>(false)
    const getDateDiff = () => {
        if (fromDate && toDate) {
            setDateDiffLoading(true);
            let params = {
                start: shamsiToMiladi(fromDate),
                end: shamsiToMiladi(toDate)
            }
            useAxios.get("/sabka/calculator/get/days/difference", { params }).then(res => {
                setResult(res.data);

            }).finally(() => { setDateDiffLoading(false) })
        }
        else {
            toastError("لطفا فیلدهای از تاریخ و تا تاریخ را پر کنید.")
        }

    }
    const hectarToMeter = () => {
        if (hectar) {
            setHectarLoading(true);
            let params = {
                hectares: hectar,
            }
            useAxios.get("/sabka/calculator/get/sqm", { params }).then(res => { setMeterResult(res.data) }).finally(() => {
                setHectarLoading(false)
            })
        }
        else {
            toastError("لطفا فیلد هکتار را پر کنید.")
        }

    }
    const meterToHectar = () => {
        if (meter) {
            setMeterLoading(true)
            let params = {
                squareMeters: meter,
            }
            useAxios.get("/sabka/calculator/get/hec", { params }).then(res => { setHectarResult(res.data) }).finally(() => { setMeterLoading(false) })
        }
        else {
            toastError("لطفا فیلد متر مربع را پر کنید.")
        }

    }
    return {
        fromDate,
        setFromDate,
        toDate,
        setToDate,
        getDateDiff,
        dateDiffResult,
        setMeter,
        meter,
        hectar,
        setHectar,
        hectarToMeter,
        meterToHectar,
        hectarResult,
        meterResult,
        hectarLoading,
        meterLoading,
        dateDiffLoading
    }
}
export default useTools