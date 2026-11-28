import { useAxiosWithToken } from "@/hooks"
import { useEffect, useState } from "react"
import type { UserProgress } from "./userProgress.types"
import { useAuthStore } from "@/store/authStore"

const useUserProgress = () => {
    const { userInfo } = useAuthStore()
    const [data, setData] = useState<Array<UserProgress>>()
    const [actionLoading, setActionLoading] = useState(false)
    const getData = () => {
        const params = {
            nationalCode: userInfo?.username
        }
        setActionLoading(true)
        useAxiosWithToken.get("/sabka/score/progress", { params }).then((res) => {
            setData(res.data);
        }
        ).finally(() => {
            setActionLoading(false)
        })

    }
    useEffect(() => {
        getData()
    }, [])
    return {
        data,
        actionLoading
    }
}
export default useUserProgress