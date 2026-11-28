import { useAxiosWithToken } from "@/hooks"
import { useEffect, useState } from "react"
import type { GamificationTargetsCardProp } from "./gamificationTargets.types"
/* import { useAuthStore } from "@/store/authStore" */

const useGamificationTargets = () => {
    /* const { userInfo } = useAuthStore() */
    const [data, setData] = useState<Array<GamificationTargetsCardProp>>()
    const [actionLoading, setActionLoading] = useState(false)
    const getData = () => {
        setActionLoading(true)
        useAxiosWithToken.get("/sabka/mission/get-all").then((res) => {
            setData(res.data);
        }
        ).finally(() => {
            setActionLoading(false)
        })

    }
    /*    const getData = () => {
           setActionLoading(true)
           const params={
               nationalCode:userInfo?.username
           }
           useAxios.post("/sabka/score/progress",params).then((res) => {
               setData(res.data);
           }
           ).finally(() => {
               setActionLoading(false)
           })
   
       } */
    useEffect(() => {
        getData()
    }, [])
    return {
        data,
        actionLoading
    }
}
export default useGamificationTargets